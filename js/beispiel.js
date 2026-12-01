// Ein ausführbares Beispiel: Code-Feld, Knöpfe, Fenster und Konsole.
import { el } from './dom.js';
import { editorErstellen } from './editor.js';
import { konsoleErstellen } from './konsole.js';
import { fensterErstellen } from './fenster.js';
import { dateiWerkzeuge } from './dateien.js';
import { antworten, ausfuehren, beiBelegung, fensterEreignis, stoppen, vorbereiten, LIVE } from './python.js';

const BRAUCHT_EINGABE = /\binput\s*\(|\bsys\.stdin\b/;
const HINWEIS_NACH_MS = 10_000;

const STATUS = {
  laedt: 'Python wird geladen … Beim ersten Mal dauert das ein paar Sekunden.',
  laeuft: 'Läuft …',
  lange: 'Läuft noch … Mit »Stoppen« beendest du das Programm.',
  frage: 'Wartet auf deine Eingabe. Tippe in der Konsole und drücke Enter.',
  fenster: 'Das Fenster ist offen. Klick hinein; »Stoppen« oder × beendet das Programm.',
  ok: 'Fertig.',
  fehler: 'Mit Fehler beendet. Die Meldung steht in der Konsole.',
  gestoppt: 'Gestoppt.',
  absturz: 'Python ist abgestürzt, zum Beispiel durch zu tiefe Rekursion. Führe das Beispiel erneut aus.',
  ladefehler: 'Python konnte nicht geladen werden. Prüfe die Internetverbindung und führe das Beispiel erneut aus.',
};

/**
 * @param {object} optionen
 * @param {{ titel: string, beispiel: string, eingabe: string }} optionen.eintrag Ausgangszustand
 * @param {{ laden: () => ({ code: string, eingabe: string } | null), sichern: (stand: object | null) => void }} optionen.speicher
 * @param {boolean} [optionen.frei] freie Konsole: mit Dateien, und alles wächst mit dem Inhalt
 * @param {string} [optionen.ueberschrift]
 * @param {string} [optionen.nachfrage] Frage, bevor »Zurücksetzen« eigene Arbeit verwirft
 * @param {Function} [optionen.werkzeuge] zusätzliche Knöpfe, siehe aufgabe.js
 */
export function beispielErstellen({
  eintrag,
  speicher,
  frei = false,
  ueberschrift = 'Ausprobieren',
  nachfrage = frei ? 'Dein Programm durch das Startbeispiel ersetzen?' : '',
  werkzeuge,
}) {
  const original = { code: eintrag.beispiel, eingabe: eintrag.eingabe };
  const stand = { ...original, ...speicher.laden() };
  const merken = () =>
    speicher.sichern(stand.code === original.code && stand.eingabe === original.eingabe ? null : stand);
  let laeuft = false;
  let uhr;

  const startKnopf = el('button', { type: 'button', class: 'knopf knopf-start', onclick: () => starten() }, 'Ausführen');
  const stoppKnopf = el('button', { type: 'button', class: 'knopf', hidden: true, onclick: () => stoppen() }, 'Stoppen');
  const zurueckKnopf = el('button', { type: 'button', class: 'knopf', onclick: () => zuruecksetzen() }, 'Zurücksetzen');

  // Vorab-Eingaben braucht nur, wer keinen Browser mit Live-Eingabe hat.
  const eingabeFeld = el('textarea', { rows: '2', spellcheck: 'false' });
  eingabeFeld.value = stand.eingabe;
  eingabeFeld.addEventListener('input', () => {
    stand.eingabe = eingabeFeld.value;
    merken();
  });
  const eingabeBlock = el(
    'label',
    { class: 'eingaben' },
    el('span', {}, 'Dein Browser kann nicht live fragen. Trage die Antworten vorab ein, eine Zeile pro input().'),
    eingabeFeld,
  );
  const eingabePruefen = () => (eingabeBlock.hidden = LIVE || !BRAUCHT_EINGABE.test(stand.code));

  const editor = editorErstellen({
    code: stand.code,
    beschriftung: `Python-Code: ${eintrag.titel}`,
    beiAenderung: (code) => {
      stand.code = code;
      merken();
      eingabePruefen();
    },
    beiStart: () => starten(),
  });
  eingabePruefen();

  const status = el('p', { class: 'status', role: 'status' });
  const konsole = konsoleErstellen({ seiteMitfuehren: frei });
  const fenster = fensterErstellen(fensterEreignis);
  const ergebnis = el('div', { class: 'ergebnis', hidden: true }, status, konsole.element);

  const zeigen = (zustand, text = STATUS[zustand]) => {
    ergebnis.dataset.zustand = zustand;
    status.textContent = text;
    clearTimeout(uhr);
    if (zustand === 'laeuft') uhr = setTimeout(() => (status.textContent = STATUS.lange), HINWEIS_NACH_MS);
  };

  const dateien =
    frei &&
    dateiWerkzeuge({
      holen: () => editor.wert(),
      geaendert: () => stand.code !== original.code,
      ersetzen: (code) => {
        if (laeuft) stoppen();
        stand.code = code;
        merken();
        editor.setzen(code);
        eingabePruefen();
        queueMicrotask(verbergen);
      },
    });
  const zusatz = werkzeuge?.(() => editor.wert());

  const verbergen = () => {
    ergebnis.hidden = true;
    fenster.leeren();
  };

  async function starten() {
    if (laeuft || startKnopf.disabled) return;
    laeuft = true;
    konsole.leeren();
    fenster.leeren();
    ergebnis.hidden = false;
    const hatteFokus = document.activeElement === startKnopf;
    startKnopf.hidden = true;
    stoppKnopf.hidden = false;
    if (hatteFokus) stoppKnopf.focus();

    const grund = await ausfuehren({
      code: editor.wert(),
      eingabe: eingabeFeld.value,
      beiAusgabe: konsole.schreiben,
      beiStatus: zeigen,
      beiFrage: () => konsole.fragen(antworten),
      beiFenster: (baum) => fenster.zeigen(baum),
    });

    konsole.anzeigen();
    konsole.eingabeEntfernen();
    // Ein Fenster verschwindet, sobald sein Programm nicht mehr auf Klicks wartet.
    if (grund !== 'ok') fenster.leeren();
    laeuft = false;
    const stoppHatteFokus = document.activeElement === stoppKnopf;
    stoppKnopf.hidden = true;
    startKnopf.hidden = false;
    startKnopf.disabled = false;
    if (stoppHatteFokus) startKnopf.focus();
    zeigen(grund, grund === 'ok' && konsole.istLeer() ? 'Fertig. Das Programm hat nichts ausgegeben.' : STATUS[grund]);
    konsole.nachfuehren();
  }

  function zuruecksetzen() {
    // Steckt eigene Arbeit im Code-Feld, erst nachfragen.
    if (nachfrage && stand.code !== original.code && !window.confirm(nachfrage)) return;
    if (laeuft) stoppen();
    if (dateien) dateien.zuruecksetzen();
    Object.assign(stand, original);
    merken();
    editor.setzen(stand.code);
    eingabeFeld.value = stand.eingabe;
    eingabePruefen();
    // Erst nach dem Abschluss eines gestoppten Laufs ausblenden.
    queueMicrotask(verbergen);
  }

  beiBelegung((belegt) => {
    startKnopf.disabled = belegt && !laeuft;
    startKnopf.title = startKnopf.disabled ? 'Ein anderes Beispiel läuft noch.' : 'Strg + Enter';
  });

  const element = el(
    'div',
    { class: 'beispiel' },
    el(
      'div',
      { class: 'beispiel-kopf' },
      dateien ? dateien.titel : el('h3', {}, ueberschrift),
      el(
        'div',
        { class: 'knoepfe' },
        dateien ? dateien.knoepfe : null,
        zurueckKnopf,
        zusatz ? zusatz.knoepfe : null,
        stoppKnopf,
        startKnopf,
      ),
    ),
    dateien ? dateien.meldung : null,
    editor.element,
    zusatz ? zusatz.bereich : null,
    eingabeBlock,
    fenster.element,
    ergebnis,
  );
  element.addEventListener('focusin', vorbereiten, { once: true });
  startKnopf.addEventListener('pointerenter', vorbereiten, { once: true });
  if (zusatz?.pruefen) {
    element.addEventListener(
      'keydown',
      (ereignis) => {
        if (ereignis.key === 'Enter' && ereignis.shiftKey && (ereignis.ctrlKey || ereignis.metaKey)) {
          ereignis.preventDefault();
          ereignis.stopPropagation();
          zusatz.pruefen();
        }
      },
      true,
    );
  }

  return element;
}
