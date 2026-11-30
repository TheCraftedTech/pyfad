// Ein ausführbares Beispiel: Code-Feld, Eingaben, Knöpfe und Ausgabe.
import { el } from './dom.js';
import { editorErstellen } from './editor.js';
import { ausfuehren, beiBelegung, stoppen, ZEITLIMIT_SEKUNDEN } from './python.js';

const BRAUCHT_EINGABE = /\binput\s*\(|\bsys\.stdin\b/;

const STATUS = {
  laedt: 'Python wird geladen … Beim ersten Mal dauert das ein paar Sekunden.',
  laeuft: 'Läuft …',
  ok: 'Fertig.',
  fehler: 'Mit Fehler beendet. Die Meldung steht in der Ausgabe.',
  gestoppt: 'Gestoppt.',
  zeitlimit: `Nach ${ZEITLIMIT_SEKUNDEN} Sekunden abgebrochen. Prüfe, ob eine Schleife nie endet.`,
  ladefehler: 'Python konnte nicht geladen werden. Prüfe die Internetverbindung und führe das Beispiel erneut aus.',
};

/**
 * @param {object} eintrag
 * @param {{ code: string, eingabe: string }} stand bleibt beim Wechseln der Lektion erhalten
 * @returns {{ element: HTMLElement, entfernen: () => void }}
 */
export function beispielErstellen(eintrag, stand) {
  let laeuft = false;

  const startKnopf = el('button', { type: 'button', class: 'knopf knopf-start', onclick: () => starten() }, 'Ausführen');
  const stoppKnopf = el('button', { type: 'button', class: 'knopf', hidden: true, onclick: () => stoppen() }, 'Stoppen');
  const zurueckKnopf = el('button', { type: 'button', class: 'knopf', onclick: () => zuruecksetzen() }, 'Zurücksetzen');

  const eingabeFeld = el('textarea', { rows: '2', spellcheck: 'false' });
  eingabeFeld.value = stand.eingabe;
  eingabeFeld.addEventListener('input', () => (stand.eingabe = eingabeFeld.value));
  const eingabeBlock = el(
    'label',
    { class: 'eingaben' },
    el('span', {}, 'Eingaben (eine Zeile pro input())'),
    eingabeFeld,
  );
  const eingabePruefen = () => (eingabeBlock.hidden = !eintrag.eingabe && !BRAUCHT_EINGABE.test(stand.code));

  const editor = editorErstellen({
    code: stand.code,
    beschriftung: `Python-Code zum Beispiel ${eintrag.titel}`,
    beiAenderung: (code) => {
      stand.code = code;
      eingabePruefen();
    },
    beiStart: () => starten(),
  });
  eingabePruefen();

  const status = el('p', { class: 'status', role: 'status' });
  const ausgabe = el('pre', { class: 'ausgabe', tabindex: '0', 'aria-label': 'Ausgabe', hidden: true });
  const ergebnis = el('div', { class: 'ergebnis', hidden: true }, status, ausgabe);

  // Ausgaben sammeln und höchstens einmal pro Bild anzeigen.
  let puffer = [];
  let bild = 0;
  const leeren = () => {
    cancelAnimationFrame(bild);
    bild = 0;
    for (const { art, text } of puffer) {
      const letzter = ausgabe.lastElementChild;
      if (letzter?.dataset.art === art) letzter.append(text);
      else ausgabe.append(el('span', { 'data-art': art }, text));
    }
    if (puffer.length) ausgabe.hidden = false;
    puffer = [];
  };
  const schreiben = (art, text) => {
    const letzter = puffer.at(-1);
    if (letzter?.art === art) letzter.text += text;
    else puffer.push({ art, text });
    bild ||= requestAnimationFrame(leeren);
  };

  const zeigen = (zustand, text = STATUS[zustand]) => {
    ergebnis.dataset.zustand = zustand;
    status.textContent = text;
  };

  async function starten() {
    if (laeuft || startKnopf.disabled) return;
    laeuft = true;
    puffer = [];
    ausgabe.replaceChildren();
    ausgabe.hidden = true;
    ergebnis.hidden = false;
    const hatteFokus = document.activeElement === startKnopf;
    startKnopf.hidden = true;
    stoppKnopf.hidden = false;
    if (hatteFokus) stoppKnopf.focus();

    const grund = await ausfuehren({
      code: editor.wert(),
      eingabe: eingabeFeld.value,
      beiAusgabe: schreiben,
      beiStatus: zeigen,
    });

    leeren();
    laeuft = false;
    const stoppHatteFokus = document.activeElement === stoppKnopf;
    stoppKnopf.hidden = true;
    startKnopf.hidden = false;
    startKnopf.disabled = false;
    if (stoppHatteFokus) startKnopf.focus();
    zeigen(grund, grund === 'ok' && !ausgabe.textContent ? 'Fertig. Das Programm hat nichts ausgegeben.' : STATUS[grund]);
  }

  function zuruecksetzen() {
    if (laeuft) stoppen();
    stand.code = eintrag.beispiel;
    stand.eingabe = eintrag.eingabe;
    editor.setzen(stand.code);
    eingabeFeld.value = stand.eingabe;
    eingabePruefen();
    // Erst nach dem Abschluss eines gestoppten Laufs ausblenden.
    queueMicrotask(() => (ergebnis.hidden = true));
  }

  const abmelden = beiBelegung((belegt) => {
    startKnopf.disabled = belegt && !laeuft;
    startKnopf.title = startKnopf.disabled ? 'Ein anderes Beispiel läuft noch.' : 'Strg + Enter';
  });

  const element = el(
    'div',
    { class: 'beispiel' },
    el(
      'div',
      { class: 'beispiel-kopf' },
      el('h3', {}, 'Ausprobieren'),
      el('div', { class: 'knoepfe' }, zurueckKnopf, stoppKnopf, startKnopf),
    ),
    editor.element,
    eingabeBlock,
    ergebnis,
  );

  return {
    element,
    entfernen() {
      abmelden();
      if (laeuft) stoppen();
    },
  };
}
