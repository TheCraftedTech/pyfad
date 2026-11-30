// Python-Programme als Datei laden und speichern (freie Konsole).
import { el } from './dom.js';

export const MAX_DATEI = 200_000; // Zeichen; größere Programme machen das Code-Feld zäh
export const STANDARD_NAME = 'programm.py';
const SCHLUESSEL = 'pyfad:dateiname';

/** Macht aus einer Eingabe einen brauchbaren Dateinamen mit passender Endung. */
export function dateiname(roh) {
  let name = roh
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-')
    .trim()
    .replace(/^[.\s-]+/, '');
  if (!name) return STANDARD_NAME;
  if (!/\.(py|pyw|txt)$/i.test(name)) name += '.py';
  return name.slice(-100);
}

/** @returns {{ code: string } | { fehler: string }} */
export function dateiPruefen(text) {
  if (text.includes('\u0000')) return { fehler: 'Das ist keine Textdatei. Wähle ein Python-Programm (.py).' };
  const code = text
    .replace(/^﻿/, '')
    .replace(/\r\n?/g, '\n')
    .replace(/\n$/, '');
  if (code.length > MAX_DATEI) {
    return { fehler: `Die Datei ist zu groß (höchstens ${MAX_DATEI.toLocaleString('de-DE')} Zeichen).` };
  }
  return { code };
}

const gemerkterName = () => {
  try {
    return localStorage.getItem(SCHLUESSEL) ?? STANDARD_NAME;
  } catch {
    return STANDARD_NAME;
  }
};

const nameMerken = (name) => {
  try {
    if (name === STANDARD_NAME) localStorage.removeItem(SCHLUESSEL);
    else localStorage.setItem(SCHLUESSEL, name);
  } catch {
    // ohne Speicher gilt der Name bis zum nächsten Laden
  }
};

/**
 * @param {object} programm Zugriff auf das Code-Feld
 * @param {() => string} programm.holen
 * @param {(code: string) => void} programm.ersetzen
 * @param {() => boolean} programm.geaendert weicht der Code vom Startbeispiel ab?
 */
export function dateiWerkzeuge({ holen, ersetzen, geaendert }) {
  const meldung = el('p', { class: 'datei-meldung', role: 'alert', hidden: true });
  const melden = (text) => {
    meldung.textContent = text;
    meldung.hidden = !text;
  };

  const nameFeld = el('input', { type: 'text', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off' });
  nameFeld.value = gemerkterName();
  const nameSetzen = (roh) => {
    nameFeld.value = dateiname(roh);
    nameMerken(nameFeld.value);
  };
  nameFeld.addEventListener('change', () => nameSetzen(nameFeld.value));

  const auswahl = el('input', { type: 'file', accept: '.py,.pyw,.txt,text/x-python,text/plain', hidden: true });
  auswahl.addEventListener('change', async () => {
    const datei = auswahl.files[0];
    auswahl.value = ''; // dieselbe Datei darf erneut gewählt werden
    if (!datei) return;
    melden('');
    let ergebnis;
    try {
      // Vor dem Lesen grob prüfen, damit riesige Dateien gar nicht geladen werden.
      ergebnis = dateiPruefen(await datei.slice(0, MAX_DATEI * 4 + 1).text());
    } catch {
      ergebnis = { fehler: 'Die Datei konnte nicht gelesen werden.' };
    }
    if (ergebnis.fehler) return melden(ergebnis.fehler);
    const verdraengt = geaendert() && holen() !== ergebnis.code;
    if (verdraengt && !window.confirm(`Dein aktuelles Programm wird durch »${datei.name}« ersetzt. Fortfahren?`)) return;
    ersetzen(ergebnis.code);
    nameSetzen(datei.name);
  });

  const herunterladen = () => {
    nameSetzen(nameFeld.value);
    const code = holen();
    const inhalt = new Blob([code.endsWith('\n') ? code : `${code}\n`], { type: 'text/x-python;charset=utf-8' });
    const link = el('a', { href: URL.createObjectURL(inhalt), download: nameFeld.value });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
  };

  // Strg+S speichert das Programm statt der Webseite.
  document.addEventListener('keydown', (ereignis) => {
    if ((ereignis.ctrlKey || ereignis.metaKey) && !ereignis.altKey && ereignis.key.toLowerCase() === 's') {
      ereignis.preventDefault();
      herunterladen();
    }
  });

  return {
    titel: el('label', { class: 'dateiname' }, 'Datei', nameFeld),
    knoepfe: [
      el('button', { type: 'button', class: 'knopf', onclick: () => auswahl.click() }, 'Importieren'),
      el('button', { type: 'button', class: 'knopf', title: 'Strg + S', onclick: herunterladen }, 'Herunterladen'),
      auswahl,
    ],
    meldung,
    zuruecksetzen() {
      melden('');
      nameSetzen(STANDARD_NAME);
    },
  };
}
