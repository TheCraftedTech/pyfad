import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import rohdaten from '../lektionen/index.js';
import { aufbereiten, codeSaeubern } from '../js/inhalte.js';

test('alle Lektionen und Einträge sind gültig', () => {
  const { lektionen, fehler } = aufbereiten(rohdaten);
  assert.deepEqual(fehler, []);
  assert.equal(lektionen.length, rohdaten.length);
  for (const lektion of lektionen) assert.ok(lektion.eintraege.length, `${lektion.id} ist leer`);
});

test('jede Datei in lektionen/ ist in index.js eingetragen', async () => {
  const ordner = new URL('../lektionen/', import.meta.url);
  for (const datei of readdirSync(ordner).filter((d) => d.endsWith('.js') && d !== 'index.js')) {
    const { default: lektion } = await import(new URL(datei, ordner));
    assert.ok(rohdaten.includes(lektion), `${datei} fehlt in lektionen/index.js`);
  }
});

test('fehlerhafte Einträge werden gemeldet und ausgelassen', () => {
  const gut = { id: 'a', titel: 'A', erklaerung: 'x', syntax: 'x', beispiel: 'x' };
  const { lektionen, fehler } = aufbereiten([
    { id: 'eins', titel: 'Eins', eintraege: [gut, gut, { id: 'b', titel: 'B' }] },
    { id: 'eins', titel: 'Doppelt', eintraege: [] },
    { id: 'Falsch!', titel: 'x', eintraege: [] },
  ]);
  assert.equal(lektionen.length, 1);
  assert.equal(lektionen[0].eintraege.length, 1);
  assert.equal(fehler.length, 4);
});

test('Code-Blöcke verlieren nur äußere Leerzeilen', () => {
  assert.equal(codeSaeubern('\n\n    a\n\n    b\n\n'), '    a\n\n    b');
});
