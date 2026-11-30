// Übersetzt die Steuerzeichen einer Programmausgabe in Anweisungen für die Konsole.
// `\r` springt an den Zeilenanfang (Countdown, Fortschrittsbalken), `\x1b[2J` leert die Konsole.

const BAUSTEINE = /\x1bc|\x1b\[[0-9;?]*[ -/]*[@-~]|\r|\n|[^\x1b\r\n]+|\x1b/g;
const LEEREN = new Set(['\x1bc', '\x1b[2J', '\x1b[3J']);

/** So viel Ausgabe bleibt sichtbar, und so groß ist ein Block der Konsole höchstens. */
export const GRENZEN = { zeichen: 100_000, zeilen: 2_000, blockZeichen: 4_000, blockZeilen: 100 };

/**
 * Teilt Text in Stücke, die in einen Block passen.
 * @returns {{ text: string, zeilen: number }[]} `zeilen` zählt die Zeilenumbrüche
 */
export function aufteilen(text) {
  const teile = [];
  let anfang = 0;
  let zeilen = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '\n') zeilen++;
    if (i + 1 - anfang === GRENZEN.blockZeichen || zeilen === GRENZEN.blockZeilen || i === text.length - 1) {
      teile.push({ text: text.slice(anfang, i + 1), zeilen });
      anfang = i + 1;
      zeilen = 0;
    }
  }
  return teile;
}

/**
 * Jeder Zerleger merkt sich ein `\r` über mehrere Ausgaben hinweg.
 * @returns {(text: string) => ({ op: 'text', text: string } | { op: 'zeile' } | { op: 'leeren' })[]}
 */
export function zerlegerErstellen() {
  let wagenruecklauf = false;

  return (ausgabe) => {
    const schritte = [];
    const schreiben = (text) => {
      const letzter = schritte.at(-1);
      if (letzter?.op === 'text') letzter.text += text;
      else schritte.push({ op: 'text', text });
    };

    for (const [teil] of ausgabe.matchAll(BAUSTEINE)) {
      if (teil === '\r') {
        wagenruecklauf = true;
      } else if (teil === '\n') {
        wagenruecklauf = false;
        schreiben(teil);
      } else if (teil.startsWith('\x1b')) {
        // Farben und andere Befehle werden ausgelassen.
        if (LEEREN.has(teil)) {
          wagenruecklauf = false;
          schritte.push({ op: 'leeren' });
        }
      } else {
        // Erst neuer Text überschreibt die Zeile; ein `\r` am Ende löscht nichts.
        if (wagenruecklauf) schritte.push({ op: 'zeile' });
        wagenruecklauf = false;
        schreiben(teil);
      }
    }
    return schritte;
  };
}
