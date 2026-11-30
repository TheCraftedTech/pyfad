// Läuft in einem eigenen Thread: lädt Pyodide und führt Beispiele aus.
// So bleibt die Seite bedienbar, und jedes Programm lässt sich abbrechen.

// Zum Aktualisieren die Versionsnummer anheben: https://pyodide.org/
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';

// Mit »JavaScript Promise Integration« kann Python mitten im Programm auf eine Eingabe warten.
const LIVE = 'Suspending' in WebAssembly;

let bereit;
let beantworten = null; // löst die offene Frage von input() auf

async function laden() {
  const { loadPyodide } = await import(`${PYODIDE}pyodide.mjs`);
  const pyodide = await loadPyodide({ indexURL: PYODIDE });
  const antwort = await fetch(new URL('./runner.py', import.meta.url));
  if (!antwort.ok) throw new Error(`runner.py: HTTP ${antwort.status}`);
  const raum = pyodide.globals.get('dict')();
  pyodide.runPython(await antwort.text(), { globals: raum });
  return { pyodide, ausfuehren: raum.get('ausfuehren') };
}

const senden = (art, text) => self.postMessage({ typ: 'ausgabe', art, text });

const lesen = () =>
  new Promise((fertig) => {
    beantworten = fertig;
    self.postMessage({ typ: 'frage' });
  });

self.addEventListener('message', async ({ data }) => {
  if (data.typ === 'antwort') {
    // `undefined` kommt in Python als None an und beendet die Eingabe.
    beantworten?.(data.text ?? undefined);
    beantworten = null;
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

  let ok = false;
  try {
    // Lädt Pakete aus der Pyodide-Distribution nach, die der Code importiert.
    await python.pyodide.loadPackagesFromImports(data.code, { messageCallback: () => {} }).catch(() => {});
    // zoneinfo braucht die Zeitzonen-Daten, die kein import verrät.
    if (/\bzoneinfo\b/.test(data.code)) {
      await python.pyodide.loadPackage('tzdata', { messageCallback: () => {} }).catch(() => {});
    }
    self.postMessage({ typ: 'start' });
    ok = await python.ausfuehren(data.code, data.eingabe, senden, LIVE ? lesen : undefined);
  } catch (fehler) {
    senden('stderr', String(fehler));
  }
  self.postMessage({ typ: 'ende', ok });
});
