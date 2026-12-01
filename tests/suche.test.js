import test from 'node:test';
import assert from 'node:assert/strict';
import rohdaten from '../lektionen/index.js';
import { aufbereiten } from '../js/inhalte.js';
import { indexBauen, normalisieren, suchen } from '../js/suche.js';

// Eigene Probedaten: So bleiben die Tests gültig, wenn sich die Lektionen ändern.
const eintrag = (id, titel, weiteres = {}) => ({ id, titel, erklaerung: '-', syntax: '-', beispiel: '-', ...weiteres });
const probe = aufbereiten([
  {
    id: 'probe',
    titel: 'Probe',
    eintraege: [
      eintrag('zaehlen', 'Zählen', { stichworte: ['länge'] }),
      eintrag('range', 'range()', { erklaerung: 'Erzeugt eine Zahlenfolge zum Zählen.' }),
      eintrag('schleife', 'else bei Schleifen', { syntax: 'for x in range(3):' }),
      eintrag('tabelle', 'Tabelle', { tabelle: { kopf: ['Zeichen'], zeilen: [['Modulo']] }, hinweis: 'Merkwort' }),
      { art: 'aufgabe', id: 'raten', titel: 'Raten', erklaerung: 'Ein Spiel.', punkte: ['Der Würfel entscheidet.'] },
    ],
  },
]).lektionen;
const index = indexBauen(probe);
const ids = (anfrage) => suchen(index, anfrage).map((t) => t.eintrag.id);

test('Titeltreffer stehen vorne', () => {
  assert.equal(ids('range')[0], 'range');
  assert.equal(ids('zähl')[0], 'zaehlen');
});

test('Umlaute dürfen ausgeschrieben werden', () => {
  assert.equal(normalisieren('Länge Größe'), 'laenge groesse');
  assert.deepEqual(ids('zählen'), ids('zaehlen'));
  assert.deepEqual(ids('laenge'), ['zaehlen']);
});

test('alle Begriffe müssen vorkommen', () => {
  assert.deepEqual(ids('for else'), ['schleife']);
  assert.deepEqual(ids('range quatschwort'), []);
  assert.deepEqual(ids('   '), []);
});

test('auch Tabellen, Merksätze und Aufgaben werden durchsucht', () => {
  assert.deepEqual(ids('modulo'), ['tabelle']);
  assert.deepEqual(ids('merkwort'), ['tabelle']);
  assert.deepEqual(ids('würfel'), ['raten']);
  assert.deepEqual(ids('aufgabe 1'), ['raten']);
});

test('wichtige Befehle der Lektionen werden gefunden', () => {
  const echt = indexBauen(aufbereiten(rohdaten).lektionen);
  for (const wort of ['print', 'input', 'if', 'while', 'for', 'range', 'random', 'try', 'break', 'sleep', 'boolean']) {
    assert.ok(suchen(echt, wort).length, wort);
  }
});
