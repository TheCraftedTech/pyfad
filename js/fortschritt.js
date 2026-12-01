// Merkt sich, welche Aufgaben und Fragen gelöst sind. Nur in diesem Browser.

const SCHLUESSEL = 'pyfad:fortschritt';

/** @param {() => Storage} bereich */
export function fortschrittErstellen(bereich = () => localStorage) {
  const beobachter = new Set();
  const lesen = () => {
    try {
      const liste = JSON.parse(bereich().getItem(SCHLUESSEL));
      return new Set(Array.isArray(liste) ? liste : []);
    } catch {
      return new Set();
    }
  };
  let stand = lesen();

  const melden = () => beobachter.forEach((funktion) => funktion());
  const sichern = () => {
    try {
      bereich().setItem(SCHLUESSEL, JSON.stringify([...stand]));
    } catch {
      // ohne Speicher gilt der Stand bis zum nächsten Laden
    }
    melden();
  };

  return {
    geschafft: (schluessel) => stand.has(schluessel),
    merken(schluessel) {
      if (stand.has(schluessel)) return;
      stand.add(schluessel);
      sichern();
    },
    loeschen() {
      stand = new Set();
      sichern();
    },
    /** Ruft die Funktion sofort und bei jeder Änderung auf. */
    beobachten(funktion) {
      beobachter.add(funktion);
      funktion();
    },
    neuLesen() {
      stand = lesen();
      melden();
    },
  };
}

export const fortschritt = fortschrittErstellen();
