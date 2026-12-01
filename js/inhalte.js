// Prüft die Lektionsdaten und bereitet sie auf. Wird beim Erzeugen der Seiten und im Browser genutzt.

const KENNUNG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** Welche Felder jede Art von Eintrag braucht. Ohne »art« ist es ein Theorie-Eintrag. */
const PFLICHT = {
  theorie: ['titel', 'erklaerung', 'syntax', 'beispiel'],
  aufgabe: ['titel', 'erklaerung'],
  frage: ['erklaerung'],
  folgt: ['titel', 'erklaerung'],
};
/** Diese Namen sind schon für Teile der Seite vergeben. */
const RESERVIERT = new Set(
  'inhalt leiste menue pfad schleier suchdialog hilfedialog trefferliste hilfe-titel gesamtstand weiterlernen'.split(' '),
);
const AUFGABE_START = '# Schreibe hier dein Programm.\n';
export const STANDARDFRAGE = 'Was gibt dieser Code aus?';

/** Startzustand der freien Konsole. */
export const KONSOLE = {
  titel: 'Konsole',
  beispiel: `import time

name = input("Wie heißt du? ")

for sekunde in range(3, 0, -1):
    print(f"\\rStart in {sekunde} …", end="")
    time.sleep(1)

print(f"\\rLos geht's, {name}!")
`.trimEnd(),
  eingabe: 'Ada',
};

/** Adresse einer Lektion oder eines Eintrags, relativ zum Stammverzeichnis der Seite. */
export function adresse(lektionsId, eintragsId) {
  return `python/${lektionsId}/${eintragsId ? `#${eintragsId}` : ''}`;
}

/** Entfernt Leerzeilen am Anfang und Leerraum am Ende eines Code-Blocks. */
export function codeSaeubern(code = '') {
  return code
    .replace(/\r\n?/g, '\n')
    .replace(/^(?:[ \t]*\n)+/, '')
    .trimEnd();
}

const istText = (wert) => typeof wert === 'string' && wert.trim() !== '';

/** Fehlerbeschreibung zu einem Eintrag oder `null`, wenn alles passt. */
function pruefeEintrag(eintrag, art) {
  if (!Object.hasOwn(PFLICHT, art)) return 'unbekannte »art«.';
  const fehlt = PFLICHT[art].filter((feld) => !istText(eintrag[feld]));
  if (fehlt.length) return `es fehlt ${fehlt.map((f) => `»${f}«`).join(', ')}.`;
  if (eintrag.tabelle && !eintrag.tabelle.zeilen?.every((z) => z.length === eintrag.tabelle.kopf?.length)) {
    return 'jede Zeile der »tabelle« braucht so viele Felder wie der »kopf«.';
  }
  if (art === 'frage') {
    if (eintrag.optionen) {
      if (!(eintrag.optionen.length >= 2 && Number.isInteger(eintrag.richtig) && eintrag.optionen[eintrag.richtig])) {
        return 'eine Auswahlfrage braucht mindestens zwei »optionen« und in »richtig« die Nummer ab 0.';
      }
    } else if (!istText(eintrag.antwort) || !istText(eintrag.code)) {
      return 'eine Frage braucht »optionen« oder »code« mit »antwort«.';
    }
  }
  if (art === 'aufgabe' && eintrag.pruefung && !istText(eintrag.loesung)) {
    return 'zu einer »pruefung« gehört eine »loesung«.';
  }
  return null;
}

function eintragAufbereiten(eintrag, art, nummer) {
  const titel = {
    aufgabe: () => `Aufgabe ${nummer}: ${eintrag.titel}`,
    frage: () => `Frage ${nummer}: ${eintrag.titel ?? STANDARDFRAGE}`,
  }[art];
  return {
    art,
    id: eintrag.id,
    nummer: nummer || null,
    titel: titel ? titel() : eintrag.titel,
    erklaerung: eintrag.erklaerung,
    stichworte: eintrag.stichworte ?? [],
    punkte: eintrag.punkte ?? [],
    tabelle: eintrag.tabelle ?? null,
    hinweis: eintrag.hinweis ?? '',
    schritte: eintrag.schritte ?? [],
    fehler: eintrag.fehler ?? '',
    probier: eintrag.probier ?? '',
    syntax: art === 'theorie' ? codeSaeubern(eintrag.syntax) : '',
    beispiel:
      art === 'theorie'
        ? codeSaeubern(eintrag.beispiel)
        : art === 'aufgabe'
          ? codeSaeubern(eintrag.start ?? AUFGABE_START)
          : '',
    eingabe: eintrag.eingabe ?? '',
    // Aufgaben
    tipps: eintrag.tipps ?? [],
    loesung: codeSaeubern(eintrag.loesung),
    pruefung: eintrag.pruefung ?? null,
    // Fragen
    frage: art === 'frage' ? (eintrag.frage ?? STANDARDFRAGE) : '',
    code: codeSaeubern(eintrag.code),
    optionen: eintrag.optionen ?? null,
    richtig: eintrag.richtig ?? null,
    antwort: eintrag.antwort ?? '',
  };
}

/**
 * @param {unknown[]} rohdaten Liste aus lektionen/index.js
 * @returns {{ lektionen: object[], fehler: string[] }} fehlerhafte Teile fehlen in `lektionen`
 */
export function aufbereiten(rohdaten) {
  const fehler = [];
  const lektionen = [];
  const lektionsIds = new Set();
  let aufgaben = 0; // Aufgaben zählen über alle Lektionen weiter

  rohdaten.forEach((roh, index) => {
    const ort = `Lektion ${index + 1}${roh?.id ? ` (${roh.id})` : ''}`;
    if (!roh || !KENNUNG.test(roh.id ?? '')) {
      fehler.push(`${ort}: »id« fehlt oder enthält andere Zeichen als a–z, 0–9 und Bindestrich.`);
      return;
    }
    if (lektionsIds.has(roh.id)) {
      fehler.push(`${ort}: »id« ist doppelt vergeben.`);
      return;
    }
    if (!istText(roh.titel) || !Array.isArray(roh.eintraege)) {
      fehler.push(`${ort}: »titel« oder »eintraege« fehlt.`);
      return;
    }
    lektionsIds.add(roh.id);

    const eintragsIds = new Set();
    const eintraege = [];
    let fragen = 0; // Fragen zählen je Lektion
    roh.eintraege.forEach((eintrag, i) => {
      const wo = `${ort}, Eintrag ${i + 1}${eintrag?.id ? ` (${eintrag.id})` : ''}`;
      if (!eintrag || !KENNUNG.test(eintrag.id ?? '') || RESERVIERT.has(eintrag.id)) {
        fehler.push(`${wo}: »id« fehlt, ist ungültig oder reserviert.`);
        return;
      }
      if (eintragsIds.has(eintrag.id)) {
        fehler.push(`${wo}: »id« ist doppelt vergeben.`);
        return;
      }
      const art = eintrag.art ?? 'theorie';
      const problem = pruefeEintrag(eintrag, art);
      if (problem) {
        fehler.push(`${wo}: ${problem}`);
        return;
      }
      eintragsIds.add(eintrag.id);
      const nummer = art === 'aufgabe' ? ++aufgaben : art === 'frage' ? ++fragen : 0;
      eintraege.push(eintragAufbereiten(eintrag, art, nummer));
    });

    const beschreibung = roh.beschreibung ?? '';
    const themen = eintraege.filter((e) => e.art === 'theorie').map((e) => e.titel);
    lektionen.push({
      id: roh.id,
      nummer: lektionen.length + 1,
      abschnitt: roh.abschnitt ?? 'Weitere Themen',
      titel: roh.titel,
      beschreibung,
      // Titel und Beschreibung für Suchmaschinen; ohne Angabe aus den Inhalten gebildet.
      seo: {
        titel: roh.seo?.titel ?? `Python ${roh.titel} mit Beispielen – Pyfad`,
        beschreibung:
          roh.seo?.beschreibung ??
          `${beschreibung} Mit Beispielen zum Ausführen im Browser: ${themen.join(', ')}.`.trim(),
      },
      eintraege,
    });
  });

  return { lektionen, fehler };
}

/** Aufeinanderfolgende Lektionen mit demselben Abschnitt. */
export function abschnitte(lektionen) {
  const gruppen = [];
  for (const lektion of lektionen) {
    if (gruppen.at(-1)?.name !== lektion.abschnitt) gruppen.push({ name: lektion.abschnitt, lektionen: [] });
    gruppen.at(-1).lektionen.push(lektion);
  }
  return gruppen;
}

/** Schlüssel aller Einträge einer Lektion, die man abhaken kann. */
export function lernziele(lektion) {
  return lektion.eintraege
    .filter((e) => e.art === 'frage' || (e.art === 'aufgabe' && e.pruefung))
    .map((e) => `${lektion.id}/${e.id}`);
}
