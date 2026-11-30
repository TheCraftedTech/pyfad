import test from 'node:test';
import assert from 'node:assert/strict';
import rohdaten from '../lektionen/index.js';
import { aufbereiten } from '../js/inhalte.js';
import { zerlegen } from '../js/highlight.js';
import { ausruecken, einruecken, neueZeile } from '../js/einruecken.js';

const zusammen = (teile) => teile.map((t) => t.text).join('');
const typVon = (code, text) => zerlegen(code).find((t) => t.text === text)?.typ;
const anwenden = (code, a) => code.slice(0, a.von) + a.text + code.slice(a.bis);

test('Highlighting verändert den Code nie', () => {
  const proben = ['', '"offen', "'''offen\nzwei", 'f"{a}{{b}}"', 'x = .5 + 1e-3  # c', '@dekor\ndef f(): pass', 'ä = 1'];
  for (const lektion of aufbereiten(rohdaten).lektionen) {
    for (const e of lektion.eintraege) proben.push(e.syntax, e.beispiel);
  }
  for (const code of proben) assert.equal(zusammen(zerlegen(code)), code);
});

test('Highlighting erkennt die wichtigsten Bausteine', () => {
  assert.equal(typVon('for i in x:', 'for'), 'schluessel');
  assert.equal(typVon('print(1)', 'print'), 'eingebaut');
  assert.equal(typVon('a.print()', 'print'), '');
  assert.equal(typVon('def gruss():', 'gruss'), 'name');
  assert.equal(typVon('x = "# kein Kommentar"', '"# kein Kommentar"'), 'text');
  assert.equal(typVon('f"Hallo {name}!"', '{name}'), 'feld');
  assert.equal(typVon('wert2 = 7', '7'), 'zahl');
  assert.equal(typVon('  @property', '@property'), 'dekorator');
});

test('Enter übernimmt und vertieft die Einrückung', () => {
  const code = 'for i in x:';
  assert.equal(anwenden(code, neueZeile(code, code.length, code.length)), 'for i in x:\n    ');
  const innen = '    a = 1';
  assert.equal(anwenden(innen, neueZeile(innen, innen.length, innen.length)), '    a = 1\n    ');
});

test('Tab rückt bis zur nächsten Stufe oder mehrere Zeilen ein', () => {
  assert.equal(anwenden('ab', einruecken('ab', 2, 2)), 'ab  ');
  assert.equal(anwenden('a\nb\nc', einruecken('a\nb\nc', 0, 3)), '    a\n    b\nc');
  assert.equal(anwenden('a\nb', einruecken('a\nb', 0, 2)), '    a\nb');
});

test('Umschalt+Tab rückt aus und behält die Schreibmarke', () => {
  const a = ausruecken('        x', 9, 9);
  assert.equal(anwenden('        x', a), '    x');
  assert.equal(a.start, 5);
  assert.equal(anwenden('    a\n  b', ausruecken('    a\n  b', 0, 9)), 'a\nb');
});
