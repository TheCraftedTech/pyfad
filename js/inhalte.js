// Prüft die Lektionsdaten und bereitet sie für die Oberfläche auf.

const KENNUNG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const PFLICHT_EINTRAG = ['titel', 'erklaerung', 'syntax', 'beispiel'];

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
      if (!eintrag || !KENNUNG.test(eintrag.id ?? '')) {
        fehler.push(`${wo}: »id« fehlt oder ist ungültig.`);
        return;
      }
      if (eintragsIds.has(eintrag.id)) {
        fehler.push(`${wo}: »id« ist doppelt vergeben.`);
        return;
      }
      const fehlt = PFLICHT_EINTRAG.filter((feld) => !istText(eintrag[feld]));
      if (fehlt.length) {
        fehler.push(`${wo}: es fehlt ${fehlt.map((f) => `»${f}«`).join(', ')}.`);
        return;
      }
      eintragsIds.add(eintrag.id);
      eintraege.push({
        id: eintrag.id,
        titel: eintrag.titel,
        erklaerung: eintrag.erklaerung,
        stichworte: eintrag.stichworte ?? [],
        syntax: codeSaeubern(eintrag.syntax),
        beispiel: codeSaeubern(eintrag.beispiel),
        eingabe: eintrag.eingabe ?? '',
      });
    });

    lektionen.push({
      id: roh.id,
      nummer: lektionen.length + 1,
      titel: roh.titel,
      beschreibung: roh.beschreibung ?? '',
      eintraege,
    });
  });

  return { lektionen, fehler };
}
