import test from 'node:test';
import assert from 'node:assert/strict';
import { zerlegerErstellen } from '../js/steuerzeichen.js';
import { speicherFuer } from '../js/speicher.js';

const text = (t) => ({ op: 'text', text: t });
const zeile = { op: 'zeile' };

test('normale Ausgabe bleibt ein Stück', () => {
  assert.deepEqual(zerlegerErstellen()('a\nb\n'), [text('a\nb\n')]);
  assert.deepEqual(zerlegerErstellen()('a\r\nb'), [text('a\nb')]);
});

test('\\r überschreibt die Zeile erst, wenn neuer Text kommt', () => {
  const zerlegen = zerlegerErstellen();
  assert.deepEqual(zerlegen('\rStart in 3'), [zeile, text('Start in 3')]);
  assert.deepEqual(zerlegen('50 %\r'), [text('50 %')]);
  assert.deepEqual(zerlegen('100 %'), [zeile, text('100 %')]);
});

test('Konsole leeren und Farbbefehle auslassen', () => {
  assert.deepEqual(zerlegerErstellen()('alt\x1b[2J\x1b[Hneu'), [text('alt'), { op: 'leeren' }, text('neu')]);
  assert.deepEqual(zerlegerErstellen()('\x1b[31mrot\x1b[0m'), [text('rot')]);
});

test('Speicher übersteht gesperrten oder kaputten Inhalt', () => {
  const daten = new Map();
  const speicher = speicherFuer('x', () => ({
    getItem: (k) => daten.get(k) ?? null,
    setItem: (k, v) => daten.set(k, v),
    removeItem: (k) => daten.delete(k),
  }));
  assert.equal(speicher.laden(), null);
  speicher.sichern({ code: 'a', eingabe: '' });
  assert.deepEqual(speicher.laden(), { code: 'a', eingabe: '' });
  speicher.sichern(null);
  assert.equal(daten.size, 0);
  daten.set('pyfad:x', '{kaputt');
  assert.equal(speicher.laden(), null);

  const gesperrt = speicherFuer('x', () => {
    throw new Error('gesperrt');
  });
  assert.equal(gesperrt.laden(), null);
  gesperrt.sichern({ code: 'a', eingabe: '' });
});
