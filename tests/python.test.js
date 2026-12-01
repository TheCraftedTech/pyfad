// Führt alle Beispiele mit dem lokalen Python durch dieselbe Datei aus, die der Browser nutzt.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import rohdaten from '../lektionen/index.js';
import { aufbereiten, KONSOLE } from '../js/inhalte.js';
import { MOEGLICH } from '../js/moeglichkeiten.js';

const runner = fileURLToPath(new URL('../js/runner.py', import.meta.url));
const python = ['python3', 'python'].find((name) => spawnSync(name, ['-c', '']).status === 0);

// `antworten` simuliert die Live-Eingabe: jede Frage nimmt die nächste Zeile, null ist Strg+D.
const HILFE = `
import asyncio, json, runpy, sys, time
modul = runpy.run_path(sys.argv[1])
time.sleep = lambda sekunden: None
ergebnisse = []
for auftrag in json.load(sys.stdin):
    teile = []
    antworten = auftrag.get("antworten")
    lesen = None if antworten is None else (lambda: antworten.pop(0))
    ok = asyncio.run(modul["ausfuehren"](auftrag["code"], auftrag["eingabe"], lambda art, text: teile.append([art, text]), lesen))
    ergebnisse.append({"ok": ok, "teile": teile})
json.dump(ergebnisse, sys.stdout)
`;

const ordner = mkdtempSync(join(tmpdir(), 'pyfad-test-'));
after(() => rmSync(ordner, { recursive: true, force: true }));

function laufen(auftraege) {
  const lauf = spawnSync(python, ['-X', 'utf8', '-c', HILFE, runner], {
    input: JSON.stringify(auftraege),
    encoding: 'utf8',
    timeout: 30_000,
    cwd: ordner,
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
    l.eintraege
      .filter((e) => e.art === 'theorie')
      .map((e) => ({ name: `${l.id}/${e.id}`, code: e.beispiel, eingabe: e.eingabe })),
  );
  alle.push({ name: 'konsole', code: KONSOLE.beispiel, eingabe: KONSOLE.eingabe });
  // Pakete und Netz gibt es nur im Browser.
  for (const e of MOEGLICH.filter((m) => !m.nurBrowser)) {
    alle.push({ name: `moeglichkeiten/${e.id}`, code: e.beispiel, eingabe: e.eingabe });
  }
  laufen(alle).forEach((ergebnis, i) => {
    assert.ok(ergebnis.ok, `${alle[i].name}\n${text(ergebnis, 'stderr')}`);
    assert.ok(text(ergebnis, 'stdout'), `${alle[i].name} gibt nichts aus`);
  });
});

test('das Startgerüst jeder Aufgabe läuft ohne Fehler', ohne, () => {
  const aufgaben = aufbereiten(rohdaten)
    .lektionen.flatMap((l) => l.eintraege)
    .filter((e) => e.art === 'aufgabe');
  laufen(aufgaben.map((e) => ({ code: e.beispiel, eingabe: '' }))).forEach((ergebnis, i) =>
    assert.ok(ergebnis.ok, aufgaben[i].id),
  );
});

test('Vorab-Eingaben, Fehlermeldungen und Grenzen', ohne, () => {
  const [eingabe, leer, alles, fehler, syntax, flut, riesig, wartet, ende] = laufen([
    { code: 'print("Hallo", input("Name? "))', eingabe: 'Ada' },
    { code: 'input()', eingabe: '' },
    { code: 'import sys\nfor z in sys.stdin:\n    print(z.strip())\nprint(repr(sys.stdin.read()))', eingabe: 'a\nb' },
    { code: 'a = 1\nb = a / 0', eingabe: '' },
    { code: 'if True\n    pass', eingabe: '' },
    {
      code: 'import time\nstart = time.monotonic()\nfor i in range(3000):\n    print(i)\nprint(time.monotonic() - start > 0.5)',
      eingabe: '',
    },
    { code: 'print("a" * 1_000_000, end="Ende")', eingabe: '' },
    { code: 'import asyncio\nawait asyncio.sleep(0)\nprint("da")', eingabe: '' },
    { code: 'raise SystemExit', eingabe: '' },
  ]);

  assert.equal(text(eingabe, 'stdout'), 'Name? Hallo Ada\n');
  assert.equal(text(eingabe, 'eingabe'), 'Ada\n');
  assert.match(text(leer, 'stderr'), /EOFError: Keine Eingabe mehr/);
  assert.equal(text(alles, 'stdout'), "a\nb\n''\n");
  assert.match(text(fehler, 'stderr'), /line 2[\s\S]*b = a \/ 0[\s\S]*ZeroDivisionError/);
  assert.doesNotMatch(text(fehler, 'stderr'), /runner\.py/);
  assert.match(text(syntax, 'stderr'), /SyntaxError/);
  // Viel Ausgabe wird gebremst, aber nie abgebrochen.
  assert.equal(flut.ok, true);
  assert.match(text(flut, 'stdout'), /\n2999\nTrue\n$/);
  assert.equal(riesig.ok, true);
  assert.equal(text(riesig, 'stdout').length, 150_000 + 'Ende'.length);
  assert.equal(text(wartet, 'stdout'), 'da\n');
  assert.equal(ende.ok, true);
});

test('Live-Eingabe fragt erst, wenn das Programm liest', ohne, () => {
  const [dialog, strgD, schleife] = laufen([
    {
      code: 'a = input("A? ")\nprint("erst", a)\nb = input("B? ")\nprint(a + b)',
      eingabe: 'wird ignoriert',
      antworten: ['x', ''],
    },
    { code: 'input()', eingabe: '', antworten: [null] },
    { code: 'import sys\nprint(sum(int(z) for z in sys.stdin))', eingabe: '', antworten: ['2', '3', null] },
  ]);

  assert.equal(text(dialog, 'stdout'), 'A? erst x\nB? x\n');
  // Im Browser zeigt die Konsole das Getippte selbst an.
  assert.equal(text(dialog, 'eingabe'), '');
  assert.match(text(strgD, 'stderr'), /EOFError/);
  assert.equal(text(schleife, 'stdout'), '5\n');
});
