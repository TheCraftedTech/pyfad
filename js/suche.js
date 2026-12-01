// Volltextsuche mit verwandten Begriffen und Tippfehler-Toleranz. Ohne DOM, damit sie testbar bleibt.
import { SYNONYME } from './synonyme.js';
import { adresse } from './inhalte.js';

/** Kleinschreibung, Umlaute ausgeschrieben, Akzente entfernt: »Länge« findet auch »laenge«. */
export function normalisieren(text) {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

export const woerter = (text) => normalisieren(text).match(/[a-z0-9_]+/g) ?? [];

/** Alles, was die Suche finden soll: Einträge der Lektionen und weitere Seiten. */
export function dokumente(lektionen, weitere = []) {
  const ausLektionen = lektionen.flatMap((lektion) =>
    lektion.eintraege.map((e) => ({
      art: e.art,
      titel: e.titel,
      ort: `Lektion ${lektion.nummer}: ${lektion.titel}`,
      url: adresse(lektion.id, e.id),
      stichworte: e.stichworte,
      text: [
        e.frage,
        e.erklaerung,
        ...e.punkte,
        e.hinweis,
        e.fehler,
        e.probier,
        ...e.schritte.flat(),
        ...(e.tabelle ? [e.tabelle.kopf, ...e.tabelle.zeilen].flat() : []),
      ]
        .join(' ')
        .replaceAll('`', ''),
      code: [e.syntax, e.art === 'theorie' ? e.beispiel : '', e.code].join('\n'),
    })),
  );
  return [...ausLektionen, ...weitere];
}

export function indexBauen(docs) {
  return docs.map((dok, position) => ({
    dok,
    position,
    titel: woerter(dok.titel),
    stichworte: woerter(dok.stichworte.join(' ')),
    text: woerter(dok.text),
    code: woerter(dok.code),
    roh: `${dok.titel}\n${dok.stichworte.join(' ')}\n${dok.code}`.toLowerCase(),
  }));
}

/** Wie gut passt ein Wort zum Suchbegriff? Kurze Begriffe müssen genau stimmen (»if«, »in«). */
function guete(wort, begriff) {
  if (wort === begriff) return 1;
  if (begriff.length < 3) return 0;
  if (wort.startsWith(begriff)) return 0.75;
  // Zusammengesetzte Wörter: »schleife« steckt in »zaehlschleife«.
  return begriff.length >= 5 && wort.includes(begriff) ? 0.55 : 0;
}

const beste = (liste, begriff) => liste.reduce((max, wort) => Math.max(max, guete(wort, begriff)), 0);

/** Damerau-Levenshtein-Abstand: Vertauschte, fehlende oder falsche Buchstaben. */
export function abstand(a, b) {
  const reihen = [Array.from({ length: b.length + 1 }, (_, i) => i)];
  for (let i = 1; i <= a.length; i++) {
    reihen[i] = [i];
    for (let j = 1; j <= b.length; j++) {
      const gleich = a[i - 1] === b[j - 1] ? 0 : 1;
      reihen[i][j] = Math.min(reihen[i - 1][j] + 1, reihen[i][j - 1] + 1, reihen[i - 1][j - 1] + gleich);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        reihen[i][j] = Math.min(reihen[i][j], reihen[i - 2][j - 2] + 1);
      }
    }
  }
  return reihen[a.length][b.length];
}

function aehnlich(liste, begriff) {
  if (begriff.length < 4) return false;
  const erlaubt = begriff.length >= 8 ? 2 : 1;
  return liste.some((wort) => Math.abs(wort.length - begriff.length) <= erlaubt && abstand(wort, begriff) <= erlaubt);
}

function bewerten(eintrag, begriff) {
  let punkte = Math.max(
    100 * beste(eintrag.titel, begriff),
    70 * beste(eintrag.stichworte, begriff),
    14 * beste(eintrag.text, begriff),
    6 * beste(eintrag.code, begriff),
  );
  // Verwandte Begriffe zählen nur in Überschrift und Stichworten, sonst findet man alles.
  for (const verwandt of SYNONYME.get(begriff) ?? []) {
    for (const wort of woerter(verwandt)) {
      if (eintrag.titel.includes(wort)) punkte = Math.max(punkte, 55);
      else if (eintrag.stichworte.includes(wort)) punkte = Math.max(punkte, 35);
    }
  }
  return punkte;
}

/**
 * Jeder Suchbegriff muss passen. Erklärungen stehen vor Aufgaben und Fragen.
 * @returns {{ dok: object, punkte: number }[]}
 */
export function suchen(index, anfrage) {
  const eingabe = anfrage.trim().toLowerCase();
  if (!eingabe) return [];
  const begriffe = woerter(eingabe);
  const ergebnis = [];

  // Reine Zeichen wie »==« oder »+=« wörtlich suchen.
  if (!begriffe.length) {
    for (const eintrag of index) {
      if (eintrag.roh.includes(eingabe)) {
        const imTitel = eintrag.dok.titel.toLowerCase().includes(eingabe);
        ergebnis.push({ eintrag, punkte: imTitel ? 100 : eintrag.dok.art === 'theorie' ? 20 : 10 });
      }
    }
  } else {
    const rechne = (unscharf) => {
      for (const eintrag of index) {
        let summe = 0;
        const alle = begriffe.every((begriff) => {
          let punkte = bewerten(eintrag, begriff);
          if (!punkte && unscharf && aehnlich([...eintrag.titel, ...eintrag.stichworte], begriff)) punkte = 30;
          summe += punkte;
          return punkte > 0;
        });
        if (!alle) continue;
        if (eintrag.titel.join(' ').startsWith(begriffe.join(' '))) summe += 50;
        if (eintrag.dok.art === 'theorie') summe += 25;
        ergebnis.push({ eintrag, punkte: summe });
      }
    };
    rechne(false);
    // Erst wenn nichts passt, werden Tippfehler verziehen.
    if (!ergebnis.length) rechne(true);
  }

  return ergebnis
    .sort((a, b) => b.punkte - a.punkte || a.eintrag.position - b.eintrag.position)
    .map(({ eintrag, punkte }) => ({ dok: eintrag.dok, punkte }));
}

/** Ein kurzer Ausschnitt des Textes rund um den ersten passenden Begriff. */
export function ausschnitt(text, anfrage, laenge = 110) {
  const begriffe = woerter(anfrage);
  const stellen = [...text.matchAll(/[\p{L}\p{N}_]+/gu)];
  const fund = stellen.find(([wort]) => begriffe.some((b) => guete(normalisieren(wort), b) > 0));
  const start = fund ? Math.max(0, text.lastIndexOf(' ', Math.max(0, fund.index - 40))) : 0;
  const teil = text.slice(start, start + laenge).trim();
  return `${start > 0 ? '… ' : ''}${teil}${start + laenge < text.length ? ' …' : ''}`;
}

/** Zerlegt einen Text in [Teil, istTreffer], damit Treffer hervorgehoben werden können. */
export function hervorheben(text, anfrage) {
  const begriffe = woerter(anfrage);
  return text
    .split(/([\p{L}\p{N}_]+)/u)
    .filter(Boolean)
    .map((teil) => [teil, begriffe.some((b) => guete(normalisieren(teil), b) > 0)]);
}
