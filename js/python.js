// Verbindung zum Python-Worker. Es läuft immer höchstens ein Beispiel.

export const ZEITLIMIT_SEKUNDEN = 15;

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
  if (!aktiv) return;
  if (data.typ === 'ausgabe') {
    aktiv.beiAusgabe(data.art, data.text);
  } else if (data.typ === 'start') {
    geladen = true;
    aktiv.beiStatus('laeuft');
    // Die Zeit zählt erst ab hier, damit langsames Laden nicht abbricht.
    aktiv.uhr = setTimeout(() => {
      verwerfen();
      abschliessen('zeitlimit');
    }, ZEITLIMIT_SEKUNDEN * 1000);
  } else if (data.typ === 'ende') {
    abschliessen(data.ok ? 'ok' : 'fehler');
  } else if (data.typ === 'ladefehler') {
    ladenGescheitert(data.text);
  }
}

/** Ein kurzer Netzwerkaussetzer soll nicht sofort als Fehler erscheinen. */
function ladenGescheitert(meldung) {
  console.warn(meldung);
  verwerfen();
  if (!aktiv) return;
  if (aktiv.neuerVersuch) {
    aktiv.neuerVersuch = false;
    senden(aktiv.auftrag);
  } else {
    abschliessen('ladefehler');
  }
}

function senden(auftrag) {
  worker ??= workerStarten();
  worker.postMessage(auftrag);
}

function workerStarten() {
  const neu = new Worker(new URL('./py-worker.js', import.meta.url), { type: 'module' });
  neu.addEventListener('message', (ereignis) => {
    if (neu === worker) empfangen(ereignis);
  });
  neu.addEventListener('error', (ereignis) => {
    if (neu === worker) ladenGescheitert(ereignis.message);
  });
  return neu;
}

/**
 * @returns {Promise<'ok'|'fehler'|'gestoppt'|'zeitlimit'|'ladefehler'|'belegt'>}
 */
export function ausfuehren({ code, eingabe, beiAusgabe, beiStatus }) {
  if (aktiv) return Promise.resolve('belegt');
  return new Promise((fertig) => {
    const auftrag = { code, eingabe };
    aktiv = { auftrag, neuerVersuch: true, beiAusgabe, beiStatus, fertig, uhr: undefined };
    melden();
    beiStatus(geladen ? 'laeuft' : 'laedt');
    senden(auftrag);
  });
}

export function stoppen() {
  if (!aktiv) return;
  verwerfen();
  abschliessen('gestoppt');
}
