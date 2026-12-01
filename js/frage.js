// Eine Verständnisfrage: auswählen oder Ausgabe eintippen, prüfen, Erklärung lesen.
import { el, mitCode } from './dom.js';
import { einfaerben } from './highlight.js';
import { antwortPasst } from './pruefen.js';
import { fortschritt } from './fortschritt.js';

export function frageErstellen({ eintrag, schluessel }) {
  let versuche = 0;
  const name = schluessel.replaceAll('/', '-');

  const codeBlock = () => {
    if (!eintrag.code) return null;
    const ziel = el('code');
    einfaerben(ziel, eintrag.code);
    return el('pre', { class: 'syntax' }, ziel);
  };

  const feld = eintrag.optionen
    ? null
    : el('textarea', {
        class: 'antwort-feld',
        rows: String(Math.min(8, eintrag.antwort.split('\n').length + 1)),
        spellcheck: 'false',
        autocapitalize: 'off',
        'aria-label': 'Deine Antwort: die Ausgabe des Programms',
        placeholder: 'Tippe die Ausgabe genau so, wie Python sie zeigen würde.',
      });
  const wahl = eintrag.optionen?.map((text, i) =>
    el(
      'label',
      { class: 'option' },
      el('input', { type: 'radio', name, value: String(i) }),
      el('span', {}, mitCode(text)),
    ),
  );

  const rueckmeldung = el('p', { class: 'rueckmeldung', role: 'status' });
  const aufloesung = el('div', { class: 'aufloesung', hidden: true });
  const zeigenKnopf = el(
    'button',
    { type: 'button', class: 'knopf', hidden: true, onclick: () => aufloesen(false) },
    'Antwort zeigen',
  );

  function aufloesen(richtig) {
    const loesung = eintrag.optionen ? eintrag.optionen[eintrag.richtig] : eintrag.antwort;
    aufloesung.replaceChildren(
      ...(richtig
        ? []
        : [
            el('p', {}, el('strong', {}, 'Richtig ist:')),
            eintrag.optionen ? el('p', {}, mitCode(loesung)) : el('pre', { class: 'syntax' }, loesung),
          ]),
      ...eintrag.erklaerung.split(/\n{2,}/).map((absatz) => el('p', {}, mitCode(absatz))),
    );
    aufloesung.hidden = false;
    zeigenKnopf.hidden = true;
  }

  function pruefen(ereignis) {
    ereignis.preventDefault();
    const gewaehlt = eintrag.optionen ? formular.querySelector('input:checked') : null;
    if (eintrag.optionen ? !gewaehlt : !feld.value.trim()) {
      rueckmeldung.textContent = eintrag.optionen ? 'Wähle zuerst eine Antwort.' : 'Tippe zuerst deine Antwort.';
      element.dataset.zustand = '';
      return;
    }
    const richtig = eintrag.optionen
      ? Number(gewaehlt.value) === eintrag.richtig
      : antwortPasst(feld.value, eintrag.antwort);
    element.dataset.zustand = richtig ? 'richtig' : 'falsch';
    if (richtig) {
      rueckmeldung.textContent = 'Richtig!';
      fortschritt.merken(schluessel);
      aufloesen(true);
    } else {
      versuche++;
      rueckmeldung.textContent = 'Noch nicht. Lies den Code Zeile für Zeile und versuch es nochmal.';
      aufloesung.hidden = true;
      zeigenKnopf.hidden = versuche < 2;
    }
  }

  const formular = el(
    'form',
    { onsubmit: pruefen },
    wahl ? el('fieldset', {}, el('legend', { class: 'nur-vorlesen' }, 'Antworten'), wahl) : feld,
    el('div', { class: 'knoepfe' }, el('button', { type: 'submit', class: 'knopf knopf-start' }, 'Prüfen'), zeigenKnopf),
  );
  const element = el(
    'div',
    { class: 'quiz' },
    el('p', { class: 'quiz-frage' }, mitCode(eintrag.frage)),
    codeBlock(),
    formular,
    rueckmeldung,
    aufloesung,
  );
  return element;
}
