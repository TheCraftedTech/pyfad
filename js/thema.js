// Helles oder dunkles Design. Ohne eigene Wahl folgt die Seite dem System.
// Beim ersten Anzeigen setzt ein kleines Skript im <head> das Design, damit nichts aufblitzt.

const SCHLUESSEL = 'pyfad:thema';
const system = window.matchMedia('(prefers-color-scheme: dark)');
const wurzel = document.documentElement;

const systemThema = () => (system.matches ? 'dunkel' : 'hell');

function gemerkt() {
  try {
    const wert = localStorage.getItem(SCHLUESSEL);
    return wert === 'hell' || wert === 'dunkel' ? wert : null;
  } catch {
    return null;
  }
}

function merken(thema) {
  try {
    // Entspricht die Wahl dem System, folgt die Seite ihm wieder.
    if (thema === systemThema()) localStorage.removeItem(SCHLUESSEL);
    else localStorage.setItem(SCHLUESSEL, thema);
  } catch {
    // ohne Speicher gilt die Wahl bis zum nächsten Laden
  }
}

/** @param {(thema: 'hell' | 'dunkel') => void} beiWechsel wird sofort und bei jedem Wechsel aufgerufen */
export function themaEinrichten(beiWechsel) {
  const knoepfe = document.querySelectorAll('.thema-knopf');
  const setzen = (thema) => {
    wurzel.dataset.thema = thema;
    const text = thema === 'dunkel' ? 'Helles Design einschalten' : 'Dunkles Design einschalten';
    for (const knopf of knoepfe) {
      knopf.setAttribute('aria-label', text);
      knopf.title = text;
    }
    beiWechsel(thema);
  };

  for (const knopf of knoepfe) {
    knopf.addEventListener('click', () => {
      const thema = wurzel.dataset.thema === 'dunkel' ? 'hell' : 'dunkel';
      merken(thema);
      setzen(thema);
    });
  }
  system.addEventListener('change', () => setzen(gemerkt() ?? systemThema()));
  // Ein Wechsel in einem anderen Tab gilt auch hier.
  window.addEventListener('storage', (ereignis) => {
    if (ereignis.key === SCHLUESSEL) setzen(gemerkt() ?? systemThema());
  });
  setzen(gemerkt() ?? systemThema());
}
