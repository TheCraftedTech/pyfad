// Merkt sich eigene Änderungen an Beispielen. Ist der Speicher gesperrt, geht es ohne weiter.

/** @param {() => Storage} bereich z. B. () => sessionStorage */
export function speicherFuer(schluessel, bereich = () => sessionStorage) {
  return {
    laden() {
      try {
        const stand = JSON.parse(bereich().getItem(`pyfad:${schluessel}`));
        return typeof stand?.code === 'string' && typeof stand?.eingabe === 'string' ? stand : null;
      } catch {
        return null;
      }
    },
    sichern(stand) {
      try {
        if (stand) bereich().setItem(`pyfad:${schluessel}`, JSON.stringify(stand));
        else bereich().removeItem(`pyfad:${schluessel}`);
      } catch {
        // z. B. privater Modus oder voller Speicher
      }
    },
  };
}
