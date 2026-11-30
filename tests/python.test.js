// Führt alle Beispiele mit dem lokalen Python durch dieselbe Datei aus, die der Browser nutzt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import rohdaten from '../lektionen/index.js';
import { aufbereiten } from '../js/inhalte.js';

const runner = fileURLToPath(new URL('../js/runner.py', import.meta.url));
const python = ['python3', 'python'].find((name) => spawnSync(name, ['-c', '']).status === 0);

const HILFE = `
import asyncio, json, runpy, sys
modul = runpy.run_path(sys.argv[1])
ergebnisse = []
for auftrag in json.load(sys.stdin):
    teile = []
    ok = asyncio.run(modul["ausfuehren"](auftrag["code"], auftrag["eingabe"], lambda art, text: teile.append([art, text])))
    ergebnisse.append({"ok": ok, "teile": teile})
json.dump(ergebnisse, sys.stdout)
`;

function laufen(auftraege) {
  const lauf = spawnSync(python, ['-X', 'utf8', '-c', HILFE, runner], {
    input: JSON.stringify(auftraege),
    encoding: 'utf8',
    timeout: 30_000,
    maxBuffer: 16 * 1024 * 1024,
  });
  assert.equal(lauf.status, 0, lauf.stderr);
  return JSON.parse(lauf.stdout);
}

const text = (ergebnis, art) =>
  ergebnis.teile
    .filter(([a]) => a === art)
    .map(([, t]) => t)
    .join('');
const ohne = { skip: python ? false : 'kein Python gefunden' };

test('alle Beispiele laufen fehlerfrei', ohne, () => {
  const alle = aufbereiten(rohdaten).lektionen.flatMap((l) =>
    l.eintraege.map((e) => ({ name: `${l.id}/${e.id}`, code: e.beispiel, eingabe: e.eingabe })),
  );
  laufen(alle).forEach((ergebnis, i) => {
    assert.ok(ergebnis.ok, `${alle[i].name}\n${text(ergebnis, 'stderr')}`);
    assert.ok(text(ergebnis, 'stdout'), `${alle[i].name} gibt nichts aus`);
  });
});

test('Eingaben, Fehlermeldungen und Grenzen', ohne, () => {
  const [eingabe, leer, fehler, syntax, flut, wartet, ende] = laufen([
    { code: 'print("Hallo", input("Name? "))', eingabe: 'Ada' },
    { code: 'input()', eingabe: '' },
    { code: 'a = 1\nb = a / 0', eingabe: '' },
    { code: 'if True\n    pass', eingabe: '' },
    { code: 'while True:\n    print("x" * 100)', eingabe: '' },
    { code: 'import asyncio\nawait asyncio.sleep(0)\nprint("da")', eingabe: '' },
    { code: 'raise SystemExit', eingabe: '' },
  ]);

  assert.equal(text(eingabe, 'stdout'), 'Name? Hallo Ada\n');
  assert.equal(text(eingabe, 'eingabe'), 'Ada\n');
  assert.match(text(leer, 'stderr'), /EOFError: Keine Eingabe mehr/);
  assert.match(text(fehler, 'stderr'), /line 2[\s\S]*b = a \/ 0[\s\S]*ZeroDivisionError/);
  assert.doesNotMatch(text(fehler, 'stderr'), /runner\.py/);
  assert.match(text(syntax, 'stderr'), /SyntaxError/);
  assert.equal(flut.ok, false);
  assert.equal(text(flut, 'stdout').length, 50_000);
  assert.match(text(flut, 'stderr'), /Abgebrochen/);
  assert.equal(text(wartet, 'stdout'), 'da\n');
  assert.equal(ende.ok, true);
});
