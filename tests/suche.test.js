import test from 'node:test';
import assert from 'node:assert/strict';
import rohdaten from '../lektionen/index.js';
import { aufbereiten } from '../js/inhalte.js';
import { abstand, ausschnitt, dokumente, hervorheben, indexBauen, normalisieren, suchen } from '../js/suche.js';
import { seitenDokumente } from '../js/moeglichkeiten.js';

const index = indexBauen(dokumente(aufbereiten(rohdaten).lektionen, seitenDokumente()));
const urls = (anfrage, wieViele = 12) =>
  suchen(index, anfrage)
    .slice(0, wieViele)
    .map((t) => t.dok.url.replace('python/', '').replace('/#', '/'));

/** Jede dieser Seiten muss unter den ersten Treffern sein. */
const erwartet = (anfrage, ziele, wieViele = 12) => {
  const gefunden = urls(anfrage, wieViele);
  for (const ziel of ziele) assert.ok(gefunden.includes(ziel), `»${anfrage}« findet ${ziel} nicht: ${gefunden.join(', ')}`);
};

test('»Schleife« findet while, for und break', () => {
  erwartet('Schleife', ['bedingungen-schleifen/while', 'bedingungen-schleifen/for-range', 'bedingungen-schleifen/break-continue']);
});

test('Alltagsbegriffe führen zum Befehl', () => {
  erwartet('Bedingung', ['erste-schritte/if-else', 'bedingungen-schleifen/and-or']);
  erwartet('Zufall', ['bedingungen-schleifen/module-random', 'module/random-mehr'], 6);
  erwartet('warten', ['listen-wahrheitswerte/time-sleep'], 6);
  erwartet('Wörterbuch', ['woerterbuecher/dict'], 4);
  erwartet('Fenster', ['gui-fenster/fenster'], 4);
  erwartet('Knopf', ['gui-fenster/button'], 4);
  erwartet('zeichnen', ['gui-projekte/canvas'], 4);
  erwartet('sortieren', ['listen-tupel/sortieren'], 4);
  erwartet('Fehler abfangen', ['bedingungen-schleifen/try-except'], 6);
  erwartet('Text zerlegen', ['texte/split-join'], 6);
  erwartet('speichern Datei', ['dateien/schreiben'], 8);
});

test('der genaue Befehl steht ganz vorne', () => {
  assert.equal(urls('while')[0], 'bedingungen-schleifen/while');
  assert.equal(urls('append')[0], 'listen-wahrheitswerte/listen-aendern');
  assert.match(urls('print()')[0], /erste-schritte\/print/);
  assert.equal(urls('lambda')[0], 'funktionen/lambda');
  assert.equal(urls('Canvas')[0], 'gui-projekte/canvas');
});

test('Tippfehler werden verziehen, Unsinn nicht', () => {
  erwartet('whlie', ['bedingungen-schleifen/while'], 4);
  erwartet('Funktoin', ['funktionen/def'], 12);
  assert.deepEqual(urls('qqqqzzzz'), []);
  assert.deepEqual(urls('   '), []);
});

test('Zeichen, kurze Wörter und mehrere Begriffe', () => {
  erwartet('==', ['erste-schritte/vergleichsoperatoren'], 8);
  erwartet('if', ['erste-schritte/if-else'], 4);
  erwartet('for range', ['bedingungen-schleifen/for-range'], 3);
  assert.deepEqual(urls('while quatschwort'), []);
});

test('Umlaute dürfen ausgeschrieben werden', () => {
  assert.equal(normalisieren('Länge Größe'), 'laenge groesse');
  assert.deepEqual(urls('zählen'), urls('zaehlen'));
});

test('Abstand, Ausschnitt und Hervorhebung', () => {
  assert.equal(abstand('while', 'whlie'), 1);
  assert.equal(abstand('abc', 'abc'), 0);
  assert.equal(abstand('', 'ab'), 2);
  const langtext = `${'Anfang '.repeat(30)}hier ist die Schleife ${'Ende '.repeat(30)}`;
  assert.match(ausschnitt(langtext, 'schleife'), /^… .*Schleife.* …$/);
  assert.deepEqual(
    hervorheben('Eine Schleife läuft', 'schleife').filter(([, t]) => t),
    [['Schleife', true]],
  );
});
