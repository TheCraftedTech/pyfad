// Läuft in einem eigenen Thread: lädt Pyodide und führt Beispiele aus.
// So bleibt die Seite bedienbar, und jedes Programm lässt sich abbrechen.

// Zum Aktualisieren die Versionsnummer anheben: https://pyodide.org/
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';
/** Der Nachbau von tkinter, weil es im Browser kein echtes gibt. */
const TKINTER = ['tkinter/__init__.py', 'tkinter/messagebox.py'];

// Mit »JavaScript Promise Integration« kann Python mitten im Programm warten.
const LIVE = 'Suspending' in WebAssembly;

let bereit;
let beantworten = null; // löst die offene Frage von input() auf
let fensterWartet = null; // löst das Warten eines Fensters auf
let ereignisse = []; // Klicks, die kamen, während Python beschäftigt war

async function holen(pfad) {
  const antwort = await fetch(new URL(pfad, import.meta.url));
  if (!antwort.ok) throw new Error(`${pfad}: HTTP ${antwort.status}`);
  return antwort.text();
}

async function laden() {
  const { loadPyodide } = await import(`${PYODIDE}pyodide.mjs`);
  const pyodide = await loadPyodide({ indexURL: PYODIDE });

  pyodide.FS.mkdirTree('/pyfad/tkinter');
  for (const datei of TKINTER) pyodide.FS.writeFile(`/pyfad/${datei}`, await holen(`../py/${datei}`));
  pyodide.runPython('import sys; sys.path.insert(0, "/pyfad")');

  const raum = pyodide.globals.get('dict')();
  pyodide.runPython(await holen('./runner.py'), { globals: raum });
  return { pyodide, ausfuehren: raum.get('ausfuehren') };
}

const senden = (art, text) => self.postMessage({ typ: 'ausgabe', art, text });

const lesen = () =>
  new Promise((fertig) => {
    beantworten = fertig;
    self.postMessage({ typ: 'frage' });
  });

const bruecke = {
  probe: false,
  zeigen: (baum) => self.postMessage({ typ: 'fenster', text: baum }),
  jetzt: () => performance.now(),
  /** Das nächste Ereignis als JSON oder nach `dauer` Millisekunden nichts. */
  warten: (dauer) =>
    new Promise((fertig) => {
      if (ereignisse.length) {
        // Kurz abgeben, damit weitere Nachrichten der Seite ankommen können.
        setTimeout(() => fertig(ereignisse.shift()), 0);
        return;
      }
      self.postMessage({ typ: 'fenster-wartet' });
      let uhr;
      fensterWartet = (ereignis) => {
        clearTimeout(uhr);
        fensterWartet = null;
        fertig(ereignis);
      };
      if (dauer >= 0) uhr = setTimeout(() => fensterWartet?.(undefined), dauer);
    }),
};

self.addEventListener('message', async ({ data }) => {
  if (data.typ === 'antwort') {
    // `undefined` kommt in Python als None an und beendet die Eingabe.
    beantworten?.(data.text ?? undefined);
    beantworten = null;
    return;
  }
  if (data.typ === 'ereignis') {
    if (fensterWartet) fensterWartet(data.text);
    else ereignisse.push(data.text);
    return;
  }

  let python;
  try {
    bereit ??= laden();
    python = await bereit;
  } catch (fehler) {
    self.postMessage({ typ: 'ladefehler', text: String(fehler) });
    return;
  }
  self.postMessage({ typ: 'bereit' });
  if (data.typ !== 'lauf') return;

  ereignisse = [];
  let ok = false;
  try {
    // Lädt Pakete aus der Pyodide-Distribution nach, die der Code importiert.
    await python.pyodide.loadPackagesFromImports(data.code, { messageCallback: () => {} }).catch(() => {});
    // zoneinfo braucht die Zeitzonen-Daten, die kein import verrät.
    if (/\bzoneinfo\b/.test(data.code)) {
      await python.pyodide.loadPackage('tzdata', { messageCallback: () => {} }).catch(() => {});
    }
    self.postMessage({ typ: 'start' });
    const pruefen = data.probe !== undefined;
    ok = await python.ausfuehren(
      data.code,
      data.eingabe,
      senden,
      LIVE && !pruefen ? lesen : undefined,
      data.probe,
      LIVE && !pruefen ? bruecke : undefined,
    );
  } catch (fehler) {
    senden('stderr', String(fehler));
  }
  self.postMessage({ typ: 'ende', ok });
});
