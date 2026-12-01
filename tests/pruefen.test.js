import test from 'node:test';
import assert from 'node:assert/strict';
import { antwortPasst, bewerten, istLeer, nurCode } from '../js/pruefen.js';
import { fortschrittErstellen } from '../js/fortschritt.js';

const lauf = (ausgabe, weiteres = {}) => ({ grund: 'ok', ausgabe, fehler: '', pausen: 0, ...weiteres });

test('Kommentare und Texte zählen nicht als Code', () => {
  assert.doesNotMatch(nurCode('# for\nprint("while")'), /for|while/);
  assert.match(nurCode('x = f"{wert}"'), /wert/);
  assert.equal(istLeer('# nur ein Kommentar\n\n'), true);
  assert.equal(istLeer('x = 1'), false);
});

test('Muster müssen in der richtigen Reihenfolge erscheinen', () => {
  const pruefung = { faelle: [{ erwartet: [['a', 'A fehlt'], ['b', 'B fehlt']] }] };
  assert.equal(bewerten(pruefung, '', [lauf('a b')]).bestanden, true);
  const falsch = bewerten(pruefung, '', [lauf('b a')]);
  assert.equal(falsch.bestanden, false);
  assert.deepEqual(falsch.punkte, [{ ok: false, text: 'Test 1: B fehlt' }]);
});

test('Code-Regeln, Verbotenes, Pausen und Abbrüche', () => {
  const pruefung = {
    code: [['\\bfor\\b', 'Schleife fehlt']],
    faelle: [{ name: 'Fall', verboten: [['nein', 'darf nicht']], pausen: 3 }],
  };
  assert.equal(bewerten(pruefung, 'for x in y: pass', [lauf('ja', { pausen: 3 })]).bestanden, true);
  assert.equal(bewerten(pruefung, '# for', [lauf('nein', { pausen: 1 })]).punkte.filter((p) => !p.ok).length, 3);
  const ende = bewerten(pruefung, 'for', [lauf('', { grund: 'zeitlimit' })]);
  assert.match(ende.punkte[1].text, /endet nicht/);
  const eof = bewerten(pruefung, 'for', [lauf('', { grund: 'fehler', fehler: 'EOFError: x' })]);
  assert.match(eof.punkte[1].text, /öfter nach einer Eingabe/);
  const bruch = bewerten(pruefung, 'for', [lauf('', { grund: 'fehler', fehler: 'Traceback\nNameError: y\n' })]);
  assert.match(bruch.punkte[1].text, /NameError: y/);
});

test('getippte Antworten: Leerraum am Rand ist egal, der Inhalt nicht', () => {
  assert.ok(antwortPasst('a \nb\n\n', 'a\nb'));
  assert.ok(antwortPasst('10 4', '10 4'));
  assert.ok(!antwortPasst('104', '10 4'));
  assert.ok(!antwortPasst('true', 'True'));
});

test('der Fortschritt wird gemerkt, gelöscht und gemeldet', () => {
  const daten = new Map();
  const speicher = () => ({ getItem: (k) => daten.get(k) ?? null, setItem: (k, v) => daten.set(k, v) });
  const f = fortschrittErstellen(speicher);
  let gemeldet = 0;
  f.beobachten(() => gemeldet++);
  f.merken('a/b');
  f.merken('a/b');
  assert.equal(gemeldet, 2);
  assert.ok(fortschrittErstellen(speicher).geschafft('a/b'));
  f.loeschen();
  assert.equal(f.geschafft('a/b'), false);

  const gesperrt = fortschrittErstellen(() => {
    throw new Error('gesperrt');
  });
  gesperrt.merken('x');
  assert.ok(gesperrt.geschafft('x'));
});
