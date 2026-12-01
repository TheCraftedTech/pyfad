// Bewertet Lösungen ohne KI: Der Code muss bestimmte Bausteine enthalten, und das Programm
// muss bei festgelegten Eingaben das Richtige ausgeben. Ohne DOM, damit alles testbar ist.
import { zerlegen } from './highlight.js';

/** Code ohne Kommentare und ohne den Inhalt von Texten: »for« in einem Text zählt nicht. */
export function nurCode(code) {
  return zerlegen(code)
    .map(({ typ, text }) => {
      if (typ === 'kommentar') return '';
      if (typ === 'text') return text.replace(/[^"'\n]/g, '');
      return text;
    })
    .join('');
}

/** `true`, wenn außer Kommentaren und Leerraum nichts dasteht. */
export const istLeer = (code) => nurCode(code).trim() === '';

const beschreiben = (fall, nummer) => {
  if (fall.name) return fall.name;
  if (fall.eingaben?.length) return `Test mit den Eingaben ${fall.eingaben.map((e) => `»${e}«`).join(', ')}`;
  return `Test ${nummer}`;
};

function laufProblem(lauf) {
  if (lauf.grund === 'zeitlimit') return 'Dein Programm endet nicht. Prüfe die Bedingung deiner Schleife.';
  if (/EOFError/.test(lauf.fehler)) {
    return 'Dein Programm fragt öfter nach einer Eingabe, als dieser Test vorsieht. Endet deine Schleife an der richtigen Stelle?';
  }
  const letzte = lauf.fehler.trim().split('\n').at(-1);
  return letzte ? `Dein Programm bricht mit einem Fehler ab: ${letzte}` : 'Dein Programm bricht ab.';
}

/** Prüft die erwarteten Muster der Reihe nach gegen die Ausgabe eines Laufs. */
function fallPruefen(fall, lauf) {
  if (lauf.grund !== 'ok') return [laufProblem(lauf)];
  const maengel = [];
  let ab = 0;
  for (const [muster, text] of fall.erwartet ?? []) {
    const suche = new RegExp(muster, 'gi');
    suche.lastIndex = ab;
    if (suche.exec(lauf.ausgabe)) ab = suche.lastIndex;
    else maengel.push(text);
  }
  for (const [muster, text] of fall.verboten ?? []) {
    if (new RegExp(muster, 'i').test(lauf.ausgabe)) maengel.push(text);
  }
  if (fall.pausen !== undefined && Math.abs(lauf.pausen - fall.pausen) > 0.01) {
    maengel.push(`Das Programm sollte insgesamt ${fall.pausen} Sekunden warten, es waren ${lauf.pausen}.`);
  }
  return maengel;
}

/**
 * @param {{ code?: [string, string][], faelle: object[] }} pruefung aus der Lektion
 * @param {string} code Lösung
 * @param {{ grund: string, ausgabe: string, fehler: string, pausen: number }[]} laeufe je Fall ein Lauf
 * @returns {{ bestanden: boolean, punkte: { ok: boolean, text: string }[] }}
 */
export function bewerten(pruefung, code, laeufe) {
  const bereinigt = nurCode(code);
  const punkte = (pruefung.code ?? []).map(([muster, text]) => ({
    ok: new RegExp(muster, 'm').test(bereinigt),
    text,
  }));

  pruefung.faelle.forEach((fall, i) => {
    const maengel = fallPruefen(fall, laeufe[i]);
    const name = beschreiben(fall, i + 1);
    if (maengel.length) punkte.push(...maengel.map((m) => ({ ok: false, text: `${name}: ${m}` })));
    else punkte.push({ ok: true, text: `${name} bestanden` });
  });

  return { bestanden: punkte.every((p) => p.ok), punkte };
}

const zeilen = (text) =>
  text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((z) => z.trimEnd())
    .join('\n')
    .replace(/^\n+|\n+$/g, '');

/** Vergleicht eine getippte Ausgabe mit der richtigen; Leerraum am Zeilenende ist egal. */
export const antwortPasst = (getippt, richtig) => zeilen(getippt) === zeilen(richtig);
