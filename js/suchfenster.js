// Das Suchfenster: öffnet sich über der Seite und ist ganz mit der Tastatur bedienbar.
import { el } from './dom.js';
import { ausschnitt, hervorheben, indexBauen, suchen } from './suche.js';

const ARTEN = { theorie: 'Befehl', aufgabe: 'Aufgabe', frage: 'Frage', folgt: 'Folgt', seite: 'Seite' };
const VORSCHLAEGE = ['Schleife', 'Bedingung', 'Liste', 'Eingabe', 'Funktion', 'Fehler', 'Zufall', 'Fenster'];
const HOECHSTENS = 30;

const markiert = (text, anfrage) =>
  hervorheben(text, anfrage).map(([teil, treffer]) => (treffer ? el('mark', {}, teil) : teil));

export function suchfensterEinrichten({ docs, wurzel }) {
  const index = indexBauen(docs);
  const dialog = document.querySelector('#suchdialog');
  const feld = dialog.querySelector('input');
  const liste = dialog.querySelector('[role="listbox"]');
  const status = dialog.querySelector('[role="status"]');
  const vorschlaege = dialog.querySelector('.vorschlaege');
  let aktiv = 0;

  const waehlen = (nummer) => {
    const punkte = [...liste.children];
    if (!punkte.length) return feld.removeAttribute('aria-activedescendant');
    aktiv = (nummer + punkte.length) % punkte.length;
    punkte.forEach((p, i) => p.setAttribute('aria-selected', String(i === aktiv)));
    feld.setAttribute('aria-activedescendant', punkte[aktiv].id);
    punkte[aktiv].scrollIntoView({ block: 'nearest' });
  };

  const zeigen = () => {
    const anfrage = feld.value.trim();
    vorschlaege.hidden = anfrage !== '';
    const treffer = suchen(index, anfrage);
    status.textContent = !anfrage
      ? ''
      : treffer.length
        ? `${treffer.length} Treffer${treffer.length > HOECHSTENS ? `, die besten ${HOECHSTENS}` : ''}`
        : 'Nichts gefunden. Versuche ein anderes Wort, zum Beispiel »Schleife« oder »print«.';
    liste.replaceChildren(
      ...treffer.slice(0, HOECHSTENS).map(({ dok }, i) =>
        el(
          'li',
          { role: 'option', id: `treffer-${i}` },
          el(
            'a',
            { href: wurzel + dok.url, tabindex: '-1' },
            el('span', { class: `art art-${dok.art}` }, ARTEN[dok.art]),
            el('strong', {}, markiert(dok.titel, anfrage)),
            el('span', { class: 'ort' }, dok.ort),
            el('span', { class: 'auszug' }, markiert(ausschnitt(dok.text, anfrage), anfrage)),
          ),
        ),
      ),
    );
    waehlen(0);
  };

  const oeffnen = (anfrage) => {
    if (anfrage !== undefined) feld.value = anfrage;
    if (!dialog.open) dialog.showModal();
    zeigen();
    feld.focus();
    feld.select();
  };
  const schliessen = () => dialog.open && dialog.close();

  vorschlaege.replaceChildren(
    el('p', {}, 'Zum Beispiel:'),
    ...VORSCHLAEGE.map((wort) => el('button', { type: 'button', class: 'knopf', onclick: () => oeffnen(wort) }, wort)),
  );

  feld.addEventListener('input', zeigen);
  feld.addEventListener('keydown', (ereignis) => {
    if (ereignis.key === 'ArrowDown' || ereignis.key === 'ArrowUp') {
      ereignis.preventDefault();
      waehlen(aktiv + (ereignis.key === 'ArrowDown' ? 1 : -1));
    } else if (ereignis.key === 'Enter') {
      ereignis.preventDefault();
      liste.children[aktiv]?.querySelector('a').click();
    }
  });
  liste.addEventListener('click', (ereignis) => {
    // Erst nach dem Sprung schließen, sonst bleibt der Fokus beim alten Element.
    if (ereignis.target.closest('a')) setTimeout(schliessen);
  });
  dialog.addEventListener('click', (ereignis) => {
    if (ereignis.target === dialog || ereignis.target.closest('[data-schliessen]')) schliessen();
  });
  for (const knopf of document.querySelectorAll('[data-suche-oeffnen]')) {
    knopf.addEventListener('click', () => oeffnen());
  }

  return { oeffnen, schliessen, istOffen: () => dialog.open };
}
