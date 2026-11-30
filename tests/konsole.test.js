import test from 'node:test';
import assert from 'node:assert/strict';
import { aufteilen, zerlegerErstellen, GRENZEN } from '../js/steuerzeichen.js';
import { speicherFuer } from '../js/speicher.js';
import { dateiname, dateiPruefen, MAX_DATEI } from '../js/dateien.js';

const text = (t) => ({ op: 'text', text: t });
const zeile = { op: 'zeile' };

test('lange Ausgaben werden verlustfrei in Blöcke geteilt', () => {
  assert.deepEqual(aufteilen(''), []);
  for (const probe of ['a', 'x'.repeat(10_001), 'z\n'.repeat(1234), `a\n${'b'.repeat(5000)}\n`]) {
    const teile = aufteilen(probe);
    assert.equal(teile.map((t) => t.text).join(''), probe);
    for (const t of teile) {
      assert.ok(t.text.length <= GRENZEN.blockZeichen && t.zeilen <= GRENZEN.blockZeilen);
      assert.equal(t.zeilen, t.text.split('\n').length - 1);
    }
  }
});

test('Dateinamen werden brauchbar gemacht', () => {
  assert.equal(dateiname('spiel'), 'spiel.py');
  assert.equal(dateiname(' Mein Spiel.PY '), 'Mein Spiel.PY');
  assert.equal(dateiname('../../etc/passwd'), 'etc-passwd.py');
  assert.equal(dateiname('a:b?.txt'), 'a-b-.txt');
  assert.equal(dateiname('   '), 'programm.py');
  assert.equal(dateiname('x'.repeat(300)).length, 100);
  assert.ok(dateiname('x'.repeat(300)).endsWith('.py'));
});

test('importierte Dateien werden geprüft und vereinheitlicht', () => {
  assert.deepEqual(dateiPruefen('﻿a = 1\r\nprint(a)\r\n'), { code: 'a = 1\nprint(a)' });
  assert.match(dateiPruefen('MZ\u0000\u0001').fehler, /keine Textdatei/);
  assert.match(dateiPruefen('x'.repeat(MAX_DATEI + 1)).fehler, /zu groß/);
});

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
