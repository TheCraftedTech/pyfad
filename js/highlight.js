// Kleines Syntax-Highlighting für Python, ohne Abhängigkeiten.

const SCHLUESSELWOERTER = new Set(
  (
    'False None True and as assert async await break class continue def del elif else except ' +
    'finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'
  ).split(' '),
);

const EINGEBAUT = new Set(
  (
    'abs aiter all anext any ascii bin bool breakpoint bytearray bytes callable chr classmethod compile complex ' +
    'delattr dict dir divmod enumerate eval exec filter float format frozenset getattr globals hasattr hash help hex ' +
    'id input int isinstance issubclass iter len list locals map max memoryview min next object oct open ord pow ' +
    'print property range repr reversed round set setattr slice sorted staticmethod str sum super tuple type vars zip ' +
    'Exception ValueError TypeError KeyError IndexError ZeroDivisionError NameError AttributeError RuntimeError ' +
    'StopIteration EOFError OSError'
  ).split(' '),
);

const MUSTER = new RegExp(
  [
    /(?<kommentar>#[^\n]*)/,
    /(?<text>(?<![\p{L}\p{N}_])[rRbBuUfF]{0,2}(?:"""(?:\\[\s\S]|[^\\])*?(?:"""|$)|'''(?:\\[\s\S]|[^\\])*?(?:'''|$)|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?))/,
    /(?<zahl>(?<![\p{L}\p{N}_])(?:0[xXoObB][\da-fA-F_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?[jJ]?))/,
    /(?<dekorator>(?<=(?:^|\n)[ \t]*)@[\p{L}\p{N}_.]+)/,
    /(?<wort>[\p{L}_][\p{L}\p{N}_]*)/,
    /(?<operator>[+\-*/%=<>!&|^~]+)/,
  ]
    .map((teil) => teil.source)
    .join('|'),
  'gu',
);

/** Zerlegt einen f-String in Text und die Ausdrücke in geschweiften Klammern. */
function fStringTeile(text) {
  return text
    .split(/(\{\{|\}\}|\{[^{}\n]*\})/)
    .filter(Boolean)
    .map((teil) => ({
      typ: teil.startsWith('{') && teil !== '{{' ? 'feld' : 'text',
      text: teil,
    }));
}

/**
 * @returns {{ typ: string, text: string }[]} aneinandergehängt ergibt das wieder exakt den Code
 */
export function zerlegen(code) {
  const teile = [];
  let ende = 0;
  let vorheriges = '';
  const nimm = (typ, text) => text && teile.push({ typ, text });

  for (const fund of code.matchAll(MUSTER)) {
    nimm('', code.slice(ende, fund.index));
    ende = fund.index + fund[0].length;
    const text = fund[0];
    let typ = Object.keys(fund.groups).find((name) => fund.groups[name] !== undefined);

    if (typ === 'text' && /^[rRbB]?[fF]/.test(text)) {
      teile.push(...fStringTeile(text));
      vorheriges = text;
      continue;
    }
    if (typ === 'wort') {
      if (SCHLUESSELWOERTER.has(text)) typ = 'schluessel';
      else if (vorheriges === 'def' || vorheriges === 'class') typ = 'name';
      else if (EINGEBAUT.has(text) && code[fund.index - 1] !== '.') typ = 'eingebaut';
      else typ = '';
    }
    nimm(typ, text);
    vorheriges = text;
  }
  nimm('', code.slice(ende));
  return teile;
}

/** Schreibt den eingefärbten Code in ein Element. */
export function einfaerben(ziel, code) {
  ziel.replaceChildren(
    ...zerlegen(code).map(({ typ, text }) => {
      if (!typ) return document.createTextNode(text);
      const span = document.createElement('span');
      span.className = `t-${typ}`;
      span.textContent = text;
      return span;
    }),
  );
}
