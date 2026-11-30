// Tastenlogik des Code-Felds. Jede Funktion beschreibt eine Ersetzung:
// Bereich [von, bis) wird durch `text` ersetzt, danach liegt die Auswahl auf [start, ende].

const STUFE = '    ';

const zeilenAnfang = (code, position) => (position === 0 ? 0 : code.lastIndexOf('\n', position - 1) + 1);

const einfuegen = (von, bis, text) => ({ von, bis, text, start: von + text.length, ende: von + text.length });

/** Enter: Einrückung übernehmen, nach einem Doppelpunkt eine Stufe tiefer. */
export function neueZeile(code, start, ende) {
  const davor = code.slice(zeilenAnfang(code, start), start);
  let einzug = davor.match(/^[ \t]*/)[0];
  if (/:\s*(#.*)?$/.test(davor)) einzug += STUFE;
  return einfuegen(start, ende, `\n${einzug}`);
}

/** Tab: Leerzeichen bis zur nächsten Stufe; bei mehreren markierten Zeilen alle einrücken. */
export function einruecken(code, start, ende) {
  if (!code.slice(start, ende).includes('\n')) {
    const spalte = start - zeilenAnfang(code, start);
    return einfuegen(start, ende, ' '.repeat(STUFE.length - (spalte % STUFE.length)));
  }
  return zeilenAendern(code, start, ende, (zeile) => (zeile ? STUFE + zeile : zeile));
}

/** Umschalt+Tab: markierte Zeilen eine Stufe ausrücken. */
export function ausruecken(code, start, ende) {
  return zeilenAendern(code, start, ende, (zeile) => zeile.replace(/^(?: {1,4}|\t)/, ''));
}

function zeilenAendern(code, start, ende, aendern) {
  const von = zeilenAnfang(code, start);
  // Endet die Auswahl direkt am Anfang einer Zeile, gehört diese nicht dazu.
  const letzte = ende > start && code[ende - 1] === '\n' ? ende - 1 : ende;
  const naechster = code.indexOf('\n', letzte);
  const bis = naechster === -1 ? code.length : naechster;

  const alt = code.slice(von, bis).split('\n');
  const neu = alt.map(aendern);
  const text = neu.join('\n');

  if (start === ende) {
    const position = Math.max(von, start + neu[0].length - alt[0].length);
    return { von, bis, text, start: position, ende: position };
  }
  return { von, bis, text, start: von, ende: von + text.length };
}
