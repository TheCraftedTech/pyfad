// Oberfläche: Navigation, Suche und Ansichten. Die Inhalte kommen aus lektionen/.
import rohdaten from '../lektionen/index.js';
import { aufbereiten } from './inhalte.js';
import { indexBauen, suchen } from './suche.js';
import { el, mitCode } from './dom.js';
import { einfaerben } from './highlight.js';
import { beispielErstellen } from './beispiel.js';

const { lektionen, fehler } = aufbereiten(rohdaten);
const suchIndex = indexBauen(lektionen);
const staende = new Map(); // eigene Änderungen an Beispielen, solange die Seite offen ist

const inhalt = document.querySelector('#inhalt');
const seite = document.querySelector('.seite');
const pfad = document.querySelector('#pfad');
const trefferListe = document.querySelector('#treffer');
const trefferStatus = document.querySelector('#treffer-status');
const suchFeld = document.querySelector('#suche');
const leiste = document.querySelector('#leiste');
const menueKnopf = document.querySelector('#menue');
const schleier = document.querySelector('#schleier');
const schmal = window.matchMedia('(max-width: 880px)');

const adresse = (lektion, eintrag) => `#/${lektion.id}${eintrag ? `/${eintrag.id}` : ''}`;

let offeneAnsicht = null; // id der gerade gezeichneten Lektion, '' = Übersicht
let beispiele = [];

/* ── Seitenleiste ───────────────────────────────────────────────────── */

function pfadZeichnen(aktiveLektion) {
  pfad.replaceChildren(
    ...lektionen.map((lektion) => {
      const offen = lektion === aktiveLektion;
      return el(
        'li',
        { class: offen ? 'station offen' : 'station' },
        el(
          'a',
          { class: 'station-link', href: adresse(lektion), 'aria-current': offen ? 'page' : false },
          el('span', { class: 'marke', 'aria-hidden': 'true' }, String(lektion.nummer)),
          el('span', {}, el('span', { class: 'nur-vorlesen' }, `Lektion ${lektion.nummer}: `), lektion.titel),
        ),
        offen &&
          el(
            'ul',
            { class: 'halte' },
            lektion.eintraege.map((eintrag) =>
              el('li', {}, el('a', { href: adresse(lektion, eintrag), 'data-ziel': eintrag.id }, eintrag.titel)),
            ),
          ),
      );
    }),
  );
}

function standortMarkieren(eintragsId) {
  for (const link of pfad.querySelectorAll('[data-ziel]')) {
    if (link.dataset.ziel === eintragsId) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

// Beim Scrollen den obersten sichtbaren Eintrag markieren.
let scrollBild = 0;
window.addEventListener(
  'scroll',
  () => {
    scrollBild ||= requestAnimationFrame(() => {
      scrollBild = 0;
      const abschnitte = [...inhalt.querySelectorAll('.eintrag')];
      if (!abschnitte.length) return;
      const amEnde = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const aktuell = amEnde
        ? abschnitte.at(-1)
        : (abschnitte.findLast((a) => a.getBoundingClientRect().top < 160) ?? abschnitte[0]);
      standortMarkieren(aktuell.id);
    });
  },
  { passive: true },
);

function leisteSetzen(offen) {
  document.body.classList.toggle('leiste-offen', offen);
  menueKnopf.setAttribute('aria-expanded', String(offen));
  schleier.hidden = !offen;
  seite.inert = offen;
}

menueKnopf.addEventListener('click', () => leisteSetzen(!document.body.classList.contains('leiste-offen')));
schleier.addEventListener('click', () => leisteSetzen(false));
schmal.addEventListener('change', () => leisteSetzen(false));
leiste.addEventListener('click', (ereignis) => {
  const link = ereignis.target.closest('a');
  if (!link) return;
  leisteSetzen(false);
  // Ein Klick auf die bereits offene Adresse löst kein »hashchange« aus.
  if (link.hash === location.hash) {
    sucheLeeren();
    anzeigen();
  }
});

/* ── Suche ──────────────────────────────────────────────────────────── */

function sucheZeigen() {
  const anfrage = suchFeld.value.trim();
  pfad.hidden = anfrage !== '';
  trefferListe.hidden = anfrage === '';
  if (!anfrage) {
    trefferStatus.textContent = '';
    trefferListe.replaceChildren();
    return;
  }
  const treffer = suchen(suchIndex, anfrage);
  trefferStatus.textContent = treffer.length
    ? `${treffer.length} Treffer`
    : 'Nichts gefunden. Versuche ein kürzeres Wort oder einen Befehl wie print.';
  trefferListe.replaceChildren(
    ...treffer.map(({ lektion, eintrag }) =>
      el(
        'li',
        {},
        el(
          'a',
          { href: adresse(lektion, eintrag) },
          el('strong', {}, eintrag.titel),
          el('span', {}, `Lektion ${lektion.nummer}: ${lektion.titel}`),
        ),
      ),
    ),
  );
}

function sucheLeeren() {
  suchFeld.value = '';
  sucheZeigen();
}

suchFeld.addEventListener('input', sucheZeigen);
suchFeld.addEventListener('keydown', (ereignis) => {
  if (ereignis.key === 'Enter') {
    trefferListe.querySelector('a')?.click();
  } else if (ereignis.key === 'ArrowDown') {
    ereignis.preventDefault();
    trefferListe.querySelector('a')?.focus();
  } else if (ereignis.key === 'Escape' && suchFeld.value) {
    ereignis.preventDefault();
    ereignis.stopPropagation();
    sucheLeeren();
  }
});

document.addEventListener('keydown', (ereignis) => {
  const tippt = ereignis.target.closest?.('input, textarea, [contenteditable]');
  if (ereignis.key === '/' && !tippt && !ereignis.ctrlKey && !ereignis.metaKey) {
    ereignis.preventDefault();
    if (schmal.matches) leisteSetzen(true);
    suchFeld.focus();
  } else if (ereignis.key === 'Escape' && document.body.classList.contains('leiste-offen')) {
    leisteSetzen(false);
    menueKnopf.focus();
  }
});

/* ── Ansichten ──────────────────────────────────────────────────────── */

function codeBlock(code) {
  const ziel = el('code');
  einfaerben(ziel, code);
  return el('pre', { class: 'syntax', tabindex: '0' }, ziel);
}

function eintragZeichnen(lektion, eintrag) {
  const schluessel = `${lektion.id}/${eintrag.id}`;
  if (!staende.has(schluessel)) staende.set(schluessel, { code: eintrag.beispiel, eingabe: eintrag.eingabe });
  const beispiel = beispielErstellen(eintrag, staende.get(schluessel));
  beispiele.push(beispiel);

  return el(
    'section',
    { class: 'eintrag', id: eintrag.id, 'aria-labelledby': `titel-${lektion.id}-${eintrag.id}` },
    el(
      'h2',
      { id: `titel-${lektion.id}-${eintrag.id}`, tabindex: '-1' },
      el('a', { href: adresse(lektion, eintrag) }, eintrag.titel),
    ),
    eintrag.erklaerung.split(/\n{2,}/).map((absatz) => el('p', {}, mitCode(absatz))),
    el('h3', {}, 'Syntax'),
    codeBlock(eintrag.syntax),
    beispiel.element,
  );
}

function nachbar(lektion, richtung) {
  if (!lektion) return el('span');
  return el(
    'a',
    { class: `nachbar ${richtung}`, href: adresse(lektion) },
    el('span', {}, richtung === 'zurueck' ? 'Vorherige Lektion' : 'Nächste Lektion'),
    el('strong', {}, `${lektion.nummer}. ${lektion.titel}`),
  );
}

function lektionZeichnen(lektion) {
  const index = lektionen.indexOf(lektion);
  return [
    el(
      'header',
      { class: 'kopf' },
      el('p', { class: 'wegweiser' }, `Lektion ${lektion.nummer} von ${lektionen.length}`),
      el('h1', { tabindex: '-1' }, lektion.titel),
      lektion.beschreibung && el('p', { class: 'vorspann' }, lektion.beschreibung),
    ),
    ...lektion.eintraege.map((eintrag) => eintragZeichnen(lektion, eintrag)),
    el(
      'nav',
      { class: 'weiter', 'aria-label': 'Benachbarte Lektionen' },
      nachbar(lektionen[index - 1], 'zurueck'),
      nachbar(lektionen[index + 1], 'vor'),
    ),
  ];
}

function startZeichnen() {
  const anzahl = lektionen.reduce((summe, l) => summe + l.eintraege.length, 0);
  return [
    el(
      'header',
      { class: 'kopf' },
      el('h1', { tabindex: '-1' }, 'Python nachschlagen, Lektion für Lektion.'),
      el(
        'p',
        { class: 'vorspann' },
        `${anzahl} Einträge in ${lektionen.length} Lektionen, in der Reihenfolge, in der man sie lernt. Jedes Beispiel kannst du ändern und direkt hier ausführen.`,
      ),
      lektionen.length > 0 &&
        el('a', { class: 'knopf knopf-start gross', href: adresse(lektionen[0]) }, 'Bei Lektion 1 anfangen'),
    ),
    el(
      'ol',
      { class: 'karte' },
      lektionen.map((lektion) =>
        el(
          'li',
          {},
          el('span', { class: 'marke', 'aria-hidden': 'true' }, String(lektion.nummer)),
          el('h2', {}, el('a', { href: adresse(lektion) }, lektion.titel)),
          el('p', {}, lektion.beschreibung),
          el(
            'ul',
            { class: 'schilder' },
            lektion.eintraege.map((e) => el('li', {}, el('a', { href: adresse(lektion, e) }, e.titel))),
          ),
        ),
      ),
    ),
  ];
}

function nichtGefundenZeichnen() {
  return [
    el(
      'header',
      { class: 'kopf' },
      el('h1', { tabindex: '-1' }, 'Diese Seite gibt es nicht'),
      el('p', { class: 'vorspann' }, 'Vielleicht wurde der Eintrag umbenannt. Suche danach oder geh zur Übersicht.'),
      el('a', { class: 'knopf knopf-start gross', href: '#/' }, 'Zur Übersicht'),
    ),
  ];
}

/* ── Adressen ───────────────────────────────────────────────────────── */

let ersterAufruf = true;

function anzeigen() {
  const [lektionsId, eintragsId] = location.hash.replace(/^#\/?/, '').split('/');
  const lektion = lektionen.find((l) => l.id === lektionsId);
  const eintrag = lektion?.eintraege.find((e) => e.id === eintragsId);
  const unbekannt = Boolean(lektionsId) && (!lektion || Boolean(eintragsId && !eintrag));
  const ansicht = unbekannt ? '?' : (lektion?.id ?? '');

  // Innerhalb einer Lektion nur scrollen, damit Ausgaben und laufender Code bleiben.
  if (ansicht !== offeneAnsicht) {
    beispiele.forEach((b) => b.entfernen());
    beispiele = [];
    offeneAnsicht = ansicht;
    const teile = unbekannt ? nichtGefundenZeichnen() : lektion ? lektionZeichnen(lektion) : startZeichnen();
    inhalt.replaceChildren(...teile);
    pfadZeichnen(unbekannt ? null : lektion);
    document.title = lektion && !unbekannt ? `${lektion.titel} · Pyfad` : 'Pyfad – Python-Referenz zum Ausprobieren';
  }

  const abschnitt = eintrag ? document.getElementById(eintrag.id) : null;
  if (abschnitt) {
    abschnitt.scrollIntoView({ behavior: 'instant' });
    abschnitt.querySelector('h2').focus({ preventScroll: true });
    standortMarkieren(eintrag.id);
    // Nach dem Laden der Schriften verschieben sich die Abstände noch einmal.
    if (ersterAufruf) document.fonts.ready.then(() => abschnitt.scrollIntoView({ behavior: 'instant' }));
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!ersterAufruf) inhalt.querySelector('h1')?.focus({ preventScroll: true });
    standortMarkieren(lektion?.eintraege[0]?.id);
  }
  ersterAufruf = false;
}

window.addEventListener('hashchange', () => {
  sucheLeeren();
  leisteSetzen(false);
  anzeigen();
});

// »Zum Inhalt springen« darf die Adresse nicht ändern.
document.querySelector('.sprung').addEventListener('click', (ereignis) => {
  ereignis.preventDefault();
  inhalt.focus();
});

if (fehler.length) {
  console.error(fehler.join('\n'));
  const meldung = document.querySelector('#datenfehler');
  meldung.hidden = false;
  meldung.append(el('ul', {}, fehler.map((f) => el('li', {}, f))));
}

history.scrollRestoration = 'manual';
anzeigen();
document.documentElement.classList.add('bereit');
