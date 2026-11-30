import test from 'node:test';
import assert from 'node:assert/strict';
import rohdaten from '../lektionen/index.js';
import { aufbereiten } from '../js/inhalte.js';
import { indexBauen, normalisieren, suchen } from '../js/suche.js';

const index = indexBauen(aufbereiten(rohdaten).lektionen);
const ids = (anfrage) => suchen(index, anfrage).map((t) => t.eintrag.id);

test('Titeltreffer stehen vorne', () => {
  assert.equal(ids('range')[0], 'range');
  assert.equal(ids('print')[0], 'print');
  assert.equal(ids('while')[0], 'while');
});

test('Umlaute dürfen ausgeschrieben werden', () => {
  assert.equal(normalisieren('Länge Größe'), 'laenge groesse');
  assert.deepEqual(ids('zählen'), ids('zaehlen'));
  assert.ok(ids('zaehlen').includes('range'));
});

test('alle Begriffe müssen vorkommen', () => {
  assert.ok(ids('for else').includes('schleifen-else'));
  assert.deepEqual(ids('range quatschwort'), []);
});

test('Code, Stichworte und leere Anfragen', () => {
  assert.ok(ids('isinstance').includes('typen'));
  assert.ok(ids('modulo').includes('arithmetik'));
  assert.deepEqual(ids('   '), []);
});
