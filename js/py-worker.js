// Läuft in einem eigenen Thread: lädt Pyodide und führt Beispiele aus.
// So bleibt die Seite bedienbar, und eine Endlosschleife lässt sich abbrechen.

// Zum Aktualisieren die Versionsnummer anheben: https://pyodide.org/
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';

let bereit;

async function laden() {
  const { loadPyodide } = await import(`${PYODIDE}pyodide.mjs`);
  const pyodide = await loadPyodide({ indexURL: PYODIDE });
  const antwort = await fetch(new URL('./runner.py', import.meta.url));
  if (!antwort.ok) throw new Error(`runner.py: HTTP ${antwort.status}`);
  const raum = pyodide.globals.get('dict')();
  pyodide.runPython(await antwort.text(), { globals: raum });
  return { pyodide, ausfuehren: raum.get('ausfuehren') };
}

self.addEventListener('message', async ({ data }) => {
  let python;
  try {
    bereit ??= laden();
    python = await bereit;
  } catch (fehler) {
    self.postMessage({ typ: 'ladefehler', text: String(fehler) });
    return;
  }

  const senden = (art, text) => self.postMessage({ typ: 'ausgabe', art, text });
  let ok = false;
  try {
    // Lädt Pakete aus der Pyodide-Distribution nach, die der Code importiert.
    await python.pyodide.loadPackagesFromImports(data.code, { messageCallback: () => {} }).catch(() => {});
    self.postMessage({ typ: 'start' });
    ok = await python.ausfuehren(data.code, data.eingabe, senden);
  } catch (fehler) {
    senden('stderr', String(fehler));
  }
  self.postMessage({ typ: 'ende', ok });
});
