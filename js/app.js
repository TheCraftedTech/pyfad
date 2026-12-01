// Macht die fertig erzeugten Seiten lebendig: ausführbare Beispiele, Suche, Menü.
import rohdaten from '../lektionen/index.js';
import { adresse, aufbereiten, KONSOLE } from './inhalte.js';
import { indexBauen, suchen } from './suche.js';
import { el } from './dom.js';
import { beispielErstellen } from './beispiel.js';
import { speicherFuer } from './speicher.js';
import { themaEinrichten } from './thema.js';
import { MOEGLICH } from './moeglichkeiten.js';

const { lektionen } = aufbereiten(rohdaten);
const suchIndex = indexBauen(lektionen);
const { wurzel, lektion: lektionsId, seite: seitenArt } = document.body.dataset;

const seite = document.querySelector('.seite');
const pfad = document.querySelector('#pfad');
const trefferListe = document.querySelector('#treffer');
const trefferStatus = document.querySelector('#treffer-status');
const suchFeld = document.querySelector('#suche');
const leiste = document.querySelector('#leiste');
const menueKnopf = document.querySelector('#menue');
const schleier = document.querySelector('#schleier');
const schmal = window.matchMedia('(max-width: 880px)');

/* ── Alte Adressen (#/lektion/eintrag) weiterleiten ─────────────────── */

if (location.hash.startsWith('#/')) {
  const [id, eintragsId] = location.hash.slice(2).split('/');
  const ziel = lektionen.find((l) => l.id === id);
  if (ziel) location.replace(wurzel + adresse(ziel.id, eintragsId));
}

/* ── Beispiele ──────────────────────────────────────────────────────── */

const lektion = lektionen.find((l) => l.id === lektionsId);

const eintraege = seitenArt === 'moeglichkeiten' ? MOEGLICH : (lektion?.eintraege ?? []);
const bereich = lektion?.id ?? seitenArt;

for (const platz of document.querySelectorAll('.beispiel[data-eintrag]')) {
  const eintrag = eintraege.find((e) => e.id === platz.dataset.eintrag);
  if (!eintrag) continue;
  const schluessel = `${bereich}/${eintrag.id}`;
  const optionen =
    eintrag.art === 'aufgabe'
      ? {
          // Lösungen sollen auch beim nächsten Besuch noch da sein.
          speicher: speicherFuer(schluessel, () => localStorage),
          ueberschrift: 'Deine Lösung',
          nachfrage: 'Deine Lösung löschen und neu beginnen?',
        }
      : { speicher: speicherFuer(schluessel) };
  platz.replaceWith(beispielErstellen({ eintrag, ...optionen }));
}

const konsolenPlatz = document.querySelector('.beispiel[data-konsole]');
if (konsolenPlatz) {
  konsolenPlatz.replaceWith(
    beispielErstellen({
      eintrag: KONSOLE,
      // Der eigene Code der Konsole bleibt auch beim nächsten Besuch erhalten.
      speicher: speicherFuer('konsole', () => localStorage),
      frei: true,
    }),
  );
}

/* ── Standort im Pfad ───────────────────────────────────────────────── */

const abschnitte = [...document.querySelectorAll('.eintrag')];

function standortMarkieren() {
  if (!abschnitte.length) return;
  const amEnde = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const gewaehlt = abschnitte.find((a) => `#${a.id}` === location.hash);
  const gewaehltSichtbar = gewaehlt && gewaehlt.getBoundingClientRect().top < window.innerHeight / 2;
  // Am Seitenende erreichen die letzten Einträge den oberen Rand nicht mehr.
  const aktuell = amEnde
    ? (gewaehltSichtbar ? gewaehlt : abschnitte.at(-1))
    : (abschnitte.findLast((a) => a.getBoundingClientRect().top < 160) ?? abschnitte[0]);
  for (const link of pfad.querySelectorAll('[data-ziel]')) {
    if (link.dataset.ziel === aktuell.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

let scrollBild = 0;
window.addEventListener(
  'scroll',
  () => {
    scrollBild ||= requestAnimationFrame(() => {
      scrollBild = 0;
      standortMarkieren();
    });
  },
  { passive: true },
);

// Durch die Beispiele ändert sich die Höhe: die verlinkte Stelle erneut anspringen.
const ziel = abschnitte.find((a) => `#${a.id}` === location.hash);
if (ziel) {
  ziel.scrollIntoView({ behavior: 'instant' });
  document.fonts.ready.then(() => ziel.scrollIntoView({ behavior: 'instant' }));
}
standortMarkieren();

/* ── Menü ───────────────────────────────────────────────────────────── */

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
  if (!ereignis.target.closest('a')) return;
  leisteSetzen(false);
  // Erst nach dem Sprung leeren, sonst verschwindet der Link vor der Navigation.
  setTimeout(sucheLeeren);
});
window.addEventListener('hashchange', standortMarkieren);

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
    ...treffer.map(({ lektion: l, eintrag }) =>
      el(
        'li',
        {},
        el(
          'a',
          { href: wurzel + adresse(l.id, eintrag.id) },
          el('strong', {}, eintrag.titel),
          el('span', {}, `Lektion ${l.nummer}: ${l.titel}`),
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
sucheZeigen(); // der Browser kann das Feld beim Zurückgehen wieder ausfüllen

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

/* ── Hell und dunkel, Footer-Karte passend dazu ─────────────────────── */

const karte = document.querySelector('iframe[data-karte]');
themaEinrichten((thema) => {
  const adresseKarte = `${karte.dataset.karte}&theme=${thema === 'dunkel' ? 'dark' : 'light'}`;
  if (karte.getAttribute('src') !== adresseKarte) karte.src = adresseKarte;
});

document.documentElement.classList.add('bereit');
