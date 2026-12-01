// Prüft die Lektionsdaten und bereitet sie auf. Wird beim Erzeugen der Seiten und im Browser genutzt.

const KENNUNG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** Welche Felder jede Art von Eintrag braucht. Ohne »art« ist es ein Theorie-Eintrag. */
const PFLICHT = {
  theorie: ['titel', 'erklaerung', 'syntax', 'beispiel'],
  aufgabe: ['titel', 'erklaerung'],
  folgt: ['titel', 'erklaerung'],
};
const AUFGABE_START = '# Schreibe hier dein Programm.\n';
/** Diese Namen sind schon für Teile der Seite vergeben. */
const RESERVIERT = new Set(['inhalt', 'leiste', 'menue', 'pfad', 'schleier', 'suche', 'treffer', 'treffer-status']);

/** Startzustand der freien Konsole. */
export const KONSOLE = {
  titel: 'Konsole',
  beispiel: `import time

name = input("Wie heißt du? ")

for sekunde in range(3, 0, -1):
    print(f"\\rStart in {sekunde} …", end="")
    time.sleep(1)

print(f"\\rLos geht's, {name}!")
`.trimEnd(),
  eingabe: 'Ada',
};

/** Adresse einer Lektion oder eines Eintrags, relativ zum Stammverzeichnis der Seite. */
export function adresse(lektionsId, eintragsId) {
  return `python/${lektionsId}/${eintragsId ? `#${eintragsId}` : ''}`;
}

/** Entfernt Leerzeilen am Anfang und Leerraum am Ende eines Code-Blocks. */
export function codeSaeubern(code) {
  return code
    .replace(/\r\n?/g, '\n')
    .replace(/^(?:[ \t]*\n)+/, '')
    .trimEnd();
}

const istText = (wert) => typeof wert === 'string' && wert.trim() !== '';

/**
 * @param {unknown[]} rohdaten Liste aus lektionen/index.js
 * @returns {{ lektionen: object[], fehler: string[] }} fehlerhafte Teile fehlen in `lektionen`
 */
export function aufbereiten(rohdaten) {
  const fehler = [];
  const lektionen = [];
  const lektionsIds = new Set();
  let aufgaben = 0; // Aufgaben zählen über alle Lektionen weiter

  rohdaten.forEach((roh, index) => {
    const ort = `Lektion ${index + 1}${roh?.id ? ` (${roh.id})` : ''}`;
    if (!roh || !KENNUNG.test(roh.id ?? '')) {
      fehler.push(`${ort}: »id« fehlt oder enthält andere Zeichen als a–z, 0–9 und Bindestrich.`);
      return;
    }
    if (lektionsIds.has(roh.id)) {
      fehler.push(`${ort}: »id« ist doppelt vergeben.`);
      return;
    }
    if (!istText(roh.titel) || !Array.isArray(roh.eintraege)) {
      fehler.push(`${ort}: »titel« oder »eintraege« fehlt.`);
      return;
    }
    lektionsIds.add(roh.id);

    const eintragsIds = new Set();
    const eintraege = [];
    roh.eintraege.forEach((eintrag, i) => {
      const wo = `${ort}, Eintrag ${i + 1}${eintrag?.id ? ` (${eintrag.id})` : ''}`;
      if (!eintrag || !KENNUNG.test(eintrag.id ?? '') || RESERVIERT.has(eintrag.id)) {
        fehler.push(`${wo}: »id« fehlt, ist ungültig oder reserviert.`);
        return;
      }
      if (eintragsIds.has(eintrag.id)) {
        fehler.push(`${wo}: »id« ist doppelt vergeben.`);
        return;
      }
      const art = eintrag.art ?? 'theorie';
      if (!Object.hasOwn(PFLICHT, art)) {
        fehler.push(`${wo}: unbekannte »art«.`);
        return;
      }
      const fehlt = PFLICHT[art].filter((feld) => !istText(eintrag[feld]));
      if (eintrag.tabelle && !eintrag.tabelle.zeilen?.every((z) => z.length === eintrag.tabelle.kopf?.length)) {
        fehler.push(`${wo}: jede Zeile der »tabelle« braucht so viele Felder wie der »kopf«.`);
        return;
      }
      if (fehlt.length) {
        fehler.push(`${wo}: es fehlt ${fehlt.map((f) => `»${f}«`).join(', ')}.`);
        return;
      }
      eintragsIds.add(eintrag.id);
      const nummer = art === 'aufgabe' ? ++aufgaben : null;
      eintraege.push({
        art,
        id: eintrag.id,
        nummer,
        titel: nummer ? `Aufgabe ${nummer}: ${eintrag.titel}` : eintrag.titel,
        erklaerung: eintrag.erklaerung,
        punkte: eintrag.punkte ?? [],
        tabelle: eintrag.tabelle ?? null,
        hinweis: eintrag.hinweis ?? '',
        stichworte: eintrag.stichworte ?? [],
        syntax: art === 'theorie' ? codeSaeubern(eintrag.syntax) : '',
        beispiel:
          art === 'theorie'
            ? codeSaeubern(eintrag.beispiel)
            : art === 'aufgabe'
              ? codeSaeubern(eintrag.start ?? AUFGABE_START)
              : '',
        eingabe: eintrag.eingabe ?? '',
      });
    });

    const beschreibung = roh.beschreibung ?? '';
    lektionen.push({
      id: roh.id,
      nummer: lektionen.length + 1,
      titel: roh.titel,
      beschreibung,
      // Titel und Beschreibung für Suchmaschinen; ohne Angabe aus den Inhalten gebildet.
      seo: {
        titel: roh.seo?.titel ?? `Python ${roh.titel} mit Beispielen – Pyfad`,
        beschreibung:
          roh.seo?.beschreibung ??
          `${beschreibung} Mit Beispielen zum Ausführen im Browser: ${eintraege.filter((e) => e.art === 'theorie').map((e) => e.titel).join(', ')}.`.trim(),
      },
      eintraege,
    });
  });

  return { lektionen, fehler };
}
