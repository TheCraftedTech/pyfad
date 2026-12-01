// Tastenkürzel der ganzen Seite.

/** Für die Hilfe (`?`) und die README. */
export const KUERZEL = [
  [['Strg', 'F'], 'Suchen (nochmal drücken: Suche des Browsers)'],
  [['/'], 'Suchen, auch mit Strg + K'],
  [['↑', '↓', 'Enter'], 'Treffer wählen und öffnen'],
  [['J'], 'Nächster Eintrag'],
  [['K'], 'Voriger Eintrag'],
  [['W'], 'Weiter zur nächsten Lektion'],
  [['Z'], 'Zurück zur vorigen Lektion'],
  [['H'], 'Übersicht'],
  [['C'], 'Freie Konsole'],
  [['S'], 'Spickzettel'],
  [['D'], 'Hell oder dunkel'],
  [['Strg', 'Enter'], 'Code ausführen (im Code-Feld)'],
  [['Strg', '⇧', 'Enter'], 'Lösung prüfen (im Code-Feld einer Aufgabe)'],
  [['Esc'], 'Fenster schließen; im Code-Feld: mit Tab verlassen'],
  [['?'], 'Diese Hilfe'],
];

export function tastenEinrichten({ suche, wurzel, menueSchliessen }) {
  const hilfe = document.querySelector('#hilfedialog');
  const hilfeOeffnen = () => {
    suche.schliessen();
    if (!hilfe.open) hilfe.showModal();
  };
  hilfe.addEventListener('click', (ereignis) => {
    if (ereignis.target === hilfe || ereignis.target.closest('[data-schliessen]')) hilfe.close();
  });
  for (const knopf of document.querySelectorAll('[data-hilfe-oeffnen]')) knopf.addEventListener('click', hilfeOeffnen);

  const gehen = (pfad) => (location.href = wurzel + pfad || './');
  const lektion = (richtung) => document.querySelector(`.weiter .${richtung}`)?.click();

  const eintrag = (schritt) => {
    const liste = [...document.querySelectorAll('.eintrag')];
    if (!liste.length) return;
    // Der oberste Eintrag, dessen Anfang schon erreicht ist.
    const jetzt = liste.findLastIndex((e) => e.getBoundingClientRect().top < 120);
    const ziel = liste[Math.min(liste.length - 1, Math.max(0, jetzt + schritt))];
    history.replaceState(null, '', `#${ziel.id}`);
    ziel.scrollIntoView({ behavior: 'instant' });
    ziel.querySelector('h2')?.focus({ preventScroll: true });
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  };

  const AKTIONEN = {
    '/': () => suche.oeffnen(),
    '?': hilfeOeffnen,
    j: () => eintrag(1),
    k: () => eintrag(-1),
    w: () => lektion('vor'),
    z: () => lektion('zurueck'),
    h: () => gehen(''),
    c: () => gehen('konsole/'),
    s: () => gehen('spickzettel/'),
    d: () => document.querySelector('.thema-knopf')?.click(),
  };

  document.addEventListener('keydown', (ereignis) => {
    const taste = ereignis.key.toLowerCase();
    const befehl = ereignis.ctrlKey || ereignis.metaKey;

    if (befehl && !ereignis.altKey && !ereignis.shiftKey && (taste === 'f' || taste === 'k')) {
      // Beim zweiten Strg + F übernimmt die Suche des Browsers.
      if (taste === 'f' && suche.istOffen()) return suche.schliessen();
      ereignis.preventDefault();
      if (hilfe.open) hilfe.close();
      menueSchliessen();
      suche.oeffnen();
      return;
    }
    if (ereignis.key === 'Escape') return menueSchliessen();

    // Einzelne Buchstaben gelten nur, wenn man gerade nirgends tippt.
    const tippt = ereignis.target.closest?.('input, textarea, select, [contenteditable], .fenster');
    if (befehl || ereignis.altKey || tippt || suche.istOffen() || hilfe.open) return;
    const aktion = AKTIONEN[taste];
    if (aktion) {
      ereignis.preventDefault();
      aktion();
    }
  });
}
