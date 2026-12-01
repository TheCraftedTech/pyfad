// Macht die fertig erzeugten Seiten lebendig: Beispiele, Aufgaben, Fragen, Suche, Fortschritt.
import rohdaten from '../lektionen/index.js';
import { adresse, aufbereiten, lernziele, KONSOLE } from './inhalte.js';
import { dokumente } from './suche.js';
import { suchfensterEinrichten } from './suchfenster.js';
import { tastenEinrichten } from './tasten.js';
import { el } from './dom.js';
import { beispielErstellen } from './beispiel.js';
import { aufgabenWerkzeuge } from './aufgabe.js';
import { frageErstellen } from './frage.js';
import { speicherFuer } from './speicher.js';
import { themaEinrichten } from './thema.js';
import { fortschritt } from './fortschritt.js';
import { MOEGLICH, seitenDokumente } from './moeglichkeiten.js';

const { lektionen } = aufbereiten(rohdaten);
const { wurzel, lektion: lektionsId, seite: seitenArt } = document.body.dataset;

const seite = document.querySelector('.seite');
const pfad = document.querySelector('#pfad');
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

/* ── Beispiele, Aufgaben und Fragen ─────────────────────────────────── */

const lektion = lektionen.find((l) => l.id === lektionsId);
const eintraege = seitenArt === 'moeglichkeiten' ? MOEGLICH : (lektion?.eintraege ?? []);
const bereich = lektion?.id ?? seitenArt;

for (const platz of document.querySelectorAll('[data-eintrag]')) {
  const eintrag = eintraege.find((e) => e.id === platz.dataset.eintrag);
  if (!eintrag) continue;
  const schluessel = `${bereich}/${eintrag.id}`;
  if (eintrag.art === 'frage') {
    platz.replaceWith(frageErstellen({ eintrag, schluessel }));
    continue;
  }
  const optionen =
    eintrag.art === 'aufgabe'
      ? {
          // Lösungen sollen auch beim nächsten Besuch noch da sein.
          speicher: speicherFuer(schluessel, () => localStorage),
          ueberschrift: 'Deine Lösung',
          nachfrage: 'Deine Lösung löschen und neu beginnen?',
          werkzeuge: aufgabenWerkzeuge({ eintrag, schluessel }),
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

/* ── Fortschritt ────────────────────────────────────────────────────── */

const ziele = new Map(lektionen.map((l) => [l.id, lernziele(l)]));

fortschritt.beobachten(() => {
  let alle = 0;
  let geschafft = 0;
  for (const [id, liste] of ziele) {
    const fertig = liste.filter(fortschritt.geschafft).length;
    alle += liste.length;
    geschafft += fertig;
    for (const feld of document.querySelectorAll(`[data-stand="${id}"]`)) {
      feld.textContent = liste.length ? `${fertig}/${liste.length}` : '';
      feld.closest('[data-lektion-kasten]')?.classList.toggle('komplett', liste.length > 0 && fertig === liste.length);
    }
    for (const balken of document.querySelectorAll(`progress[data-balken="${id}"]`)) balken.value = fertig;
  }
  for (const link of document.querySelectorAll('[data-ziel-schluessel]')) {
    const erledigt = fortschritt.geschafft(link.dataset.zielSchluessel);
    link.classList.toggle('erledigt', erledigt);
    link.title = erledigt ? 'Gelöst' : '';
  }

  const gesamt = document.querySelector('#gesamtstand');
  if (gesamt) {
    gesamt.hidden = false;
    gesamt.querySelector('progress').max = alle;
    gesamt.querySelector('progress').value = geschafft;
    gesamt.querySelector('span').textContent = `${geschafft} von ${alle} Aufgaben und Fragen gelöst`;
    gesamt.querySelector('button').hidden = geschafft === 0;
    const naechste = lektionen.find((l) => ziele.get(l.id).some((z) => !fortschritt.geschafft(z)));
    const weiter = document.querySelector('#weiterlernen');
    if (weiter) {
      const ziel = (geschafft > 0 && naechste) || lektionen[0];
      weiter.href = wurzel + adresse(ziel.id);
      weiter.textContent = !geschafft
        ? 'Bei Lektion 1 anfangen'
        : naechste
          ? `Weiter mit Lektion ${naechste.nummer}`
          : 'Alles gelöst! Von vorn ansehen';
    }
  }
});
document.querySelector('#gesamtstand button')?.addEventListener('click', () => {
  if (window.confirm('Alle Häkchen löschen? Deine Lösungen im Code-Feld bleiben erhalten.')) fortschritt.loeschen();
});
window.addEventListener('storage', () => fortschritt.neuLesen());

/* ── Standort im Pfad ───────────────────────────────────────────────── */

const bereiche = [...document.querySelectorAll('.eintrag')];

function standortMarkieren() {
  if (!bereiche.length) return;
  const amEnde = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const gewaehlt = bereiche.find((a) => `#${a.id}` === location.hash);
  const gewaehltSichtbar = gewaehlt && gewaehlt.getBoundingClientRect().top < window.innerHeight / 2;
  // Am Seitenende erreichen die letzten Einträge den oberen Rand nicht mehr.
  const aktuell = amEnde
    ? gewaehltSichtbar
      ? gewaehlt
      : bereiche.at(-1)
    : (bereiche.findLast((a) => a.getBoundingClientRect().top < 160) ?? bereiche[0]);
  for (const link of pfad.querySelectorAll('[data-ziel]')) {
    const hier = link.dataset.ziel === aktuell.id;
    if (hier && !link.hasAttribute('aria-current')) {
      link.setAttribute('aria-current', 'location');
      // Den Eintrag in der Seitenleiste sichtbar halten, ohne die Seite zu bewegen.
      const l = link.getBoundingClientRect();
      const r = leiste.getBoundingClientRect();
      if (l.top < r.top + 60 || l.bottom > r.bottom - 60) leiste.scrollTop += l.top - r.top - r.height / 2;
    } else if (!hier) {
      link.removeAttribute('aria-current');
    }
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
const verlinkt = bereiche.find((a) => `#${a.id}` === location.hash);
if (verlinkt) {
  verlinkt.scrollIntoView({ behavior: 'instant' });
  document.fonts.ready.then(() => verlinkt.scrollIntoView({ behavior: 'instant' }));
} else {
  pfad.querySelector('.station.offen')?.scrollIntoView({ block: 'nearest' });
}
standortMarkieren();
window.addEventListener('hashchange', standortMarkieren);

/* ── Menü, Suche und Tasten ─────────────────────────────────────────── */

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
  if (ereignis.target.closest('a, [data-suche-oeffnen]')) leisteSetzen(false);
});

const suche = suchfensterEinrichten({ docs: dokumente(lektionen, seitenDokumente()), wurzel });
tastenEinrichten({
  suche,
  wurzel,
  menueSchliessen: () => {
    if (!document.body.classList.contains('leiste-offen')) return;
    leisteSetzen(false);
    menueKnopf.focus();
  },
});

/* ── Hell und dunkel, Footer-Karte passend dazu ─────────────────────── */

const karte = document.querySelector('iframe[data-karte]');
themaEinrichten((thema) => {
  const adresseKarte = `${karte.dataset.karte}&theme=${thema === 'dunkel' ? 'dark' : 'light'}`;
  if (karte.getAttribute('src') !== adresseKarte) karte.src = adresseKarte;
});

// Knöpfe, die ohne JavaScript nichts täten, erst jetzt zeigen.
document.documentElement.classList.add('bereit');
