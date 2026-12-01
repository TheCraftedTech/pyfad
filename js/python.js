// Verbindung zum Python-Worker. Es läuft immer höchstens ein Programm.

/** Kann dieser Browser mitten im Programm auf Eingaben und Klicks warten? */
export const LIVE = typeof WebAssembly === 'object' && 'Suspending' in WebAssembly;
const PRUEFZEIT_MS = 8000;

let worker = null;
let geladen = false;
let aktiv = null;
const beobachter = new Set();

/** Meldet jeden Wechsel zwischen »frei« und »belegt«. Gibt eine Funktion zum Abmelden zurück. */
export function beiBelegung(funktion) {
  beobachter.add(funktion);
  funktion(aktiv !== null);
  return () => beobachter.delete(funktion);
}

const melden = () => beobachter.forEach((funktion) => funktion(aktiv !== null));

function verwerfen() {
  worker?.terminate();
  worker = null;
  geladen = false;
}

function abschliessen(grund) {
  if (!aktiv) return;
  const { fertig, uhr } = aktiv;
  clearTimeout(uhr);
  aktiv = null;
  melden();
  fertig(grund);
}

function empfangen({ data }) {
  if (data.typ === 'bereit') geladen = true;
  else if (data.typ === 'ladefehler') gescheitert(data.text);
  if (!aktiv) return;

  if (data.typ === 'ausgabe') {
    aktiv.beiAusgabe(data.art, data.text);
  } else if (data.typ === 'start') {
    aktiv.gestartet = true;
    aktiv.beiStatus?.('laeuft');
    if (aktiv.auftrag.probe !== undefined) {
      // Beim Prüfen darf eine Endlosschleife nicht ewig laufen.
      aktiv.uhr = setTimeout(() => {
        verwerfen();
        abschliessen('zeitlimit');
      }, PRUEFZEIT_MS);
    }
  } else if (data.typ === 'frage') {
    aktiv.beiStatus?.('frage');
    aktiv.beiFrage?.();
  } else if (data.typ === 'fenster') {
    aktiv.beiFenster?.(JSON.parse(data.text));
  } else if (data.typ === 'fenster-wartet') {
    aktiv.beiStatus?.('fenster');
  } else if (data.typ === 'ende') {
    abschliessen(data.ok ? 'ok' : 'fehler');
  }
}

function gescheitert(meldung) {
  console.warn(meldung);
  verwerfen();
  if (!aktiv) return; // nur das Vorladen ist gescheitert
  if (aktiv.gestartet) {
    // Ein laufendes Programm nie von selbst wiederholen.
    abschliessen('absturz');
  } else if (aktiv.neuerVersuch) {
    // Ein kurzer Netzwerkaussetzer soll nicht sofort als Fehler erscheinen.
    aktiv.neuerVersuch = false;
    senden(aktiv.auftrag);
  } else {
    abschliessen('ladefehler');
  }
}

function senden(nachricht) {
  worker ??= workerStarten();
  worker.postMessage(nachricht);
}

function workerStarten() {
  const neu = new Worker(new URL('./py-worker.js', import.meta.url), { type: 'module' });
  neu.addEventListener('message', (ereignis) => {
    if (neu === worker) empfangen(ereignis);
  });
  neu.addEventListener('error', (ereignis) => {
    if (neu === worker) gescheitert(ereignis.message);
  });
  return neu;
}

/** Lädt Python schon im Voraus, sobald jemand ein Beispiel anfasst. */
export function vorbereiten() {
  if (!worker) senden({ typ: 'laden' });
}

/**
 * @returns {Promise<'ok'|'fehler'|'gestoppt'|'zeitlimit'|'absturz'|'ladefehler'|'belegt'>}
 */
export function ausfuehren({ code, eingabe, probe, beiAusgabe, beiStatus, beiFrage, beiFenster }) {
  if (aktiv) return Promise.resolve('belegt');
  return new Promise((fertig) => {
    const auftrag = { typ: 'lauf', code, eingabe, probe };
    aktiv = { auftrag, neuerVersuch: true, gestartet: false, beiAusgabe, beiStatus, beiFrage, beiFenster, fertig };
    melden();
    beiStatus?.(geladen ? 'laeuft' : 'laedt');
    senden(auftrag);
  });
}

/** Ein Prüflauf mit festen Eingaben, festem Zufall und festen Klicks. */
export async function probelauf(code, fall) {
  let ausgabe = '';
  let fehler = '';
  let pausen = 0;
  const grund = await ausfuehren({
    code,
    eingabe: (fall.eingaben ?? []).map((zeile) => `${zeile}\n`).join(''),
    probe: JSON.stringify({ zufall: fall.zufall ?? [], ereignisse: fall.ereignisse ?? [] }),
    beiAusgabe: (art, text) => {
      if (ausgabe.length > 50_000) return;
      if (art === 'stdout' || art === 'fenster') ausgabe += text;
      else if (art === 'stderr') fehler += text;
      else if (art === 'pause') pausen += Number(text);
    },
  });
  // Fehler in einem Fenster-Befehl beenden das Programm nicht, zählen aber trotzdem.
  return { grund: grund === 'ok' && /Traceback/.test(fehler) ? 'fehler' : grund, ausgabe, fehler, pausen };
}

/** Antwort auf input(). `null` beendet die Eingabe (Strg+D). */
export function antworten(text) {
  if (!aktiv) return;
  aktiv.beiStatus?.('laeuft');
  worker?.postMessage({ typ: 'antwort', text });
}

/** Ein Klick oder Tastendruck in einem Fenster. */
export function fensterEreignis(ereignis) {
  if (aktiv) worker?.postMessage({ typ: 'ereignis', text: JSON.stringify(ereignis) });
}

export function stoppen() {
  if (!aktiv) return;
  verwerfen();
  abschliessen('gestoppt');
}
