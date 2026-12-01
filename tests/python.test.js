// Führt Beispiele, Fragen und Musterlösungen mit dem lokalen Python durch dieselbe Datei aus,
// die der Browser nutzt.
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
import { bewerten } from '../js/pruefen.js';

const runner = fileURLToPath(new URL('../js/runner.py', import.meta.url));
const nachbau = fileURLToPath(new URL('../py', import.meta.url));
const python = ['python3', 'python'].find((name) => spawnSync(name, ['-c', '']).status === 0);

const alle = aufbereiten(rohdaten).lektionen.flatMap((l) =>
  l.eintraege.map((e) => ({ ...e, name: `${l.id}/${e.id}` })),
);
const istFenster = (code) => /\btkinter\b/.test(code);

// `antworten` simuliert die Live-Eingabe: jede Frage nimmt die nächste Zeile, null ist Strg+D.
// `probe` ist der Prüfmodus mit festem Zufall und festen Klicks.
const HILFE = `
import asyncio, json, runpy, sys, time
sys.path.insert(0, sys.argv[2])
modul = runpy.run_path(sys.argv[1])
time.sleep = lambda sekunden: None
ergebnisse = []
for auftrag in json.load(sys.stdin):
    teile = []
    antworten = auftrag.get("antworten")
    lesen = None if antworten is None else (lambda: antworten.pop(0))
    ok = asyncio.run(modul["ausfuehren"](auftrag["code"], auftrag.get("eingabe", ""), lambda art, text: teile.append([art, text]), lesen, auftrag.get("probe")))
    ergebnisse.append({"ok": ok, "teile": teile})
json.dump(ergebnisse, sys.stdout)
`;

// Fenster-Programme mit dem echten tkinter: mainloop() zeigt kurz an und beendet sich.
const ECHT = `
import contextlib, io, json, sys, time
try:
    import tkinter, tkinter.messagebox
    probe = tkinter.Tk(); probe.destroy()
except Exception as fehler:
    print(json.dumps({"ohne": str(fehler)})); sys.exit()
start = tkinter.Tk.__init__
def unsichtbar(self, *a, **k):
    start(self, *a, **k)
    self.withdraw()
tkinter.Tk.__init__ = unsichtbar
def kurz(self, n=0):
    self.update()
    self.winfo_toplevel().destroy()
tkinter.Misc.mainloop = kurz
for name in ("showinfo", "showwarning", "showerror"):
    setattr(tkinter.messagebox, name, lambda *a, **k: "ok")
tkinter.messagebox.askyesno = lambda *a, **k: False
time.sleep = lambda sekunden: None
fehler = []
for auftrag in json.load(sys.stdin):
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            exec(compile(auftrag["code"], auftrag["name"], "exec"), {"__name__": "__main__"})
    except Exception as f:
        fehler.append(f"{auftrag['name']}: {type(f).__name__}: {f}")
    tkinter._default_root = None
print(json.dumps({"fehler": fehler}))
`;

const ordner = mkdtempSync(join(tmpdir(), 'pyfad-test-'));
after(() => rmSync(ordner, { recursive: true, force: true }));

function starten(skript, argumente, eingabe) {
  // -B: keine __pycache__-Ordner im Projekt anlegen.
  const lauf = spawnSync(python, ['-B', '-X', 'utf8', '-c', skript, ...argumente], {
    input: JSON.stringify(eingabe),
    encoding: 'utf8',
    timeout: 120_000,
    cwd: ordner,
    maxBuffer: 32 * 1024 * 1024,
  });
  assert.equal(lauf.status, 0, lauf.stderr || String(lauf.error));
  return JSON.parse(lauf.stdout);
}

const laufen = (auftraege) => starten(HILFE, [runner, nachbau], auftraege);
const text = (ergebnis, ...arten) =>
  ergebnis.teile
    .filter(([a]) => arten.includes(a))
    .map(([, t]) => t)
    .join('');
const ohne = { skip: python ? false : 'kein Python gefunden' };

test('alle Beispiele laufen fehlerfrei', ohne, () => {
  const beispiele = [
    ...alle.filter((e) => e.art === 'theorie').map((e) => ({ name: e.name, code: e.beispiel, eingabe: e.eingabe })),
    { name: 'konsole', code: KONSOLE.beispiel, eingabe: KONSOLE.eingabe },
    // Pakete und Netz gibt es nur im Browser.
    ...MOEGLICH.filter((m) => !m.nurBrowser).map((e) => ({ name: e.id, code: e.beispiel, eingabe: e.eingabe })),
  ].map((b) => (istFenster(b.code) ? { ...b, probe: '{}' } : b));

  laufen(beispiele).forEach((ergebnis, i) => {
    const { name } = beispiele[i];
    assert.ok(ergebnis.ok, `${name}\n${text(ergebnis, 'stderr')}`);
    assert.doesNotMatch(text(ergebnis, 'stderr'), /Traceback/, name);
    assert.ok(text(ergebnis, 'stdout', 'fenster'), `${name} zeigt nichts`);
  });
});

test('die Antworten der Fragen stimmen mit Python überein', ohne, () => {
  const fragen = alle.filter((e) => e.art === 'frage' && e.code);
  laufen(fragen.map((e) => ({ code: e.code }))).forEach((ergebnis, i) => {
    const frage = fragen[i];
    const ausgabe = text(ergebnis, 'stdout').trimEnd();
    if (!frage.optionen) {
      assert.equal(ausgabe, frage.antwort, frage.name);
      return;
    }
    // Bei Auswahlfragen mit reinem Code als richtiger Antwort: Ausgabe oder Fehlerart.
    const erwartet = /^`([^`]+)`$/.exec(frage.optionen[frage.richtig])?.[1];
    assert.ok(erwartet, `${frage.name}: richtige Antwort lässt sich nicht prüfen`);
    assert.ok(ausgabe === erwartet || text(ergebnis, 'stderr').includes(erwartet), `${frage.name}: ${ausgabe}`);
  });
});

const aufgaben = alle.filter((e) => e.art === 'aufgabe' && e.pruefung);
const prueflaeufe = (codeVon) =>
  aufgaben.flatMap((e) =>
    e.pruefung.faelle.map((fall) => ({
      code: codeVon(e),
      eingabe: (fall.eingaben ?? []).map((z) => `${z}\n`).join(''),
      probe: JSON.stringify({ zufall: fall.zufall ?? [], ereignisse: fall.ereignisse ?? [] }),
    })),
  );
function bewertet(codeVon) {
  const ergebnisse = laufen(prueflaeufe(codeVon));
  let i = 0;
  return aufgaben.map((e) => {
    const laeufe = e.pruefung.faelle.map(() => {
      const r = ergebnisse[i++];
      return {
        grund: r.ok && !/Traceback/.test(text(r, 'stderr')) ? 'ok' : 'fehler',
        ausgabe: text(r, 'stdout', 'fenster'),
        fehler: text(r, 'stderr'),
        pausen: r.teile.filter(([a]) => a === 'pause').reduce((s, [, t]) => s + Number(t), 0),
      };
    });
    return { aufgabe: e, ...bewerten(e.pruefung, codeVon(e), laeufe) };
  });
}

test('jede Aufgabe hat eine Prüfung', () => {
  const ohnePruefung = alle.filter((e) => e.art === 'aufgabe' && !e.pruefung).map((e) => e.name);
  assert.deepEqual(ohnePruefung, []);
});

test('jede Musterlösung besteht ihre Prüfung', ohne, () => {
  for (const { aufgabe, bestanden, punkte } of bewertet((e) => e.loesung)) {
    assert.ok(bestanden, `${aufgabe.name}\n${punkte.filter((p) => !p.ok).map((p) => p.text).join('\n')}`);
  }
});

test('das leere Startgerüst besteht keine Prüfung', ohne, () => {
  for (const { aufgabe, bestanden } of bewertet((e) => e.beispiel)) {
    assert.equal(bestanden, false, `${aufgabe.name} besteht ohne eigene Arbeit`);
  }
});

test('Fenster-Programme laufen auch mit dem echten tkinter', ohne, (t) => {
  const programme = alle
    .flatMap((e) => [
      { name: e.name, code: e.beispiel },
      { name: `${e.name} (Lösung)`, code: e.loesung },
    ])
    .filter((p) => istFenster(p.code));
  assert.ok(programme.length > 10);
  const ergebnis = starten(ECHT, [], programme);
  if (ergebnis.ohne) return t.skip(`kein Bildschirm für tkinter: ${ergebnis.ohne}`);
  assert.deepEqual(ergebnis.fehler, []);
});

test('Vorab-Eingaben, Fehlermeldungen und Grenzen', ohne, () => {
  const [eingabe, leer, alles, fehler, syntax, flut, riesig, wartet, ende] = laufen([
    { code: 'print("Hallo", input("Name? "))', eingabe: 'Ada' },
    { code: 'input()', eingabe: '' },
    { code: 'import sys\nfor z in sys.stdin:\n    print(z.strip())\nprint(repr(sys.stdin.read()))', eingabe: 'a\nb' },
    { code: 'a = 1\nb = a / 0' },
    { code: 'if True\n    pass' },
    { code: 'import time\nstart = time.monotonic()\nfor i in range(3000):\n    print(i)\nprint(time.monotonic() - start > 0.5)' },
    { code: 'print("a" * 1_000_000, end="Ende")' },
    { code: 'import asyncio\nawait asyncio.sleep(0)\nprint("da")' },
    { code: 'raise SystemExit' },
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
    { code: 'input()', antworten: [null] },
    { code: 'import sys\nprint(sum(int(z) for z in sys.stdin))', antworten: ['2', '3', null] },
  ]);

  assert.equal(text(dialog, 'stdout'), 'A? erst x\nB? x\n');
  // Im Browser zeigt die Konsole das Getippte selbst an.
  assert.equal(text(dialog, 'eingabe'), '');
  assert.match(text(strgD, 'stderr'), /EOFError/);
  assert.equal(text(schleife, 'stdout'), '5\n');
});

test('der tkinter-Nachbau: Klicks, Zeit, Fehler und Mischen von pack und grid', ohne, () => {
  const probe = (ereignisse) => JSON.stringify({ ereignisse });
  const kopf = 'import tkinter as tk\nf = tk.Tk()\n';
  const [klick, uhr, kaputt, mischen, unbekannt, ohneSchleife] = laufen([
    {
      code: `${kopf}e = tk.Entry(f)\ne.pack()\nl = tk.Label(f, text="-")\nl.pack()\ntk.Button(f, text="Los", command=lambda: l.config(text="Hallo " + e.get())).pack()\nf.mainloop()\nprint("zu")`,
      probe: probe([{ art: 'eingabe', nummer: 0, wert: 'Ada' }, { art: 'klick', text: 'los' }]),
    },
    { code: `${kopf}def t(n):\n    print(n)\n    if n: f.after(1000, t, n - 1)\n    else: f.destroy()\nt(3)\nf.mainloop()`, probe: '{}' },
    {
      code: `${kopf}tk.Button(f, text="x", command=lambda: 1 / 0).pack()\nf.mainloop()\nprint("weiter")`,
      probe: probe([{ art: 'klick', text: 'x' }]),
    },
    { code: `${kopf}tk.Label(f).pack()\ntk.Label(f).grid()`, probe: '{}' },
    { code: `${kopf}tk.Label(f, txt="x")`, probe: '{}' },
    { code: `${kopf}tk.Label(f, text="da").pack()`, probe: '{}' },
  ]);

  assert.match(text(klick, 'fenster'), /Hallo Ada/);
  assert.equal(text(klick, 'stdout'), 'zu\n');
  assert.equal(text(uhr, 'stdout'), '3\n2\n1\n0\n');
  assert.match(text(kaputt, 'stderr'), /Exception in Tkinter callback[\s\S]*ZeroDivisionError/);
  assert.equal(text(kaputt, 'stdout'), 'weiter\n');
  assert.match(text(mischen, 'stderr'), /TclError: cannot use geometry manager grid/);
  assert.match(text(unbekannt, 'stderr'), /unknown option "-txt"/);
  assert.match(text(ohneSchleife, 'stderr'), /mainloop/);
  assert.match(text(ohneSchleife, 'fenster'), /da/);
});
