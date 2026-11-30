// Code-Feld: Ein durchsichtiges <textarea> liegt genau über dem eingefärbten Code.
import { el } from './dom.js';
import { einfaerben } from './highlight.js';
import { ausruecken, einruecken, neueZeile } from './einruecken.js';

export function editorErstellen({ code, beschriftung, beiAenderung, beiStart }) {
  const farbe = el('code');
  const feld = el('textarea', {
    class: 'editor-feld',
    'aria-label': beschriftung,
    spellcheck: 'false',
    autocapitalize: 'off',
    autocomplete: 'off',
    autocorrect: 'off',
    wrap: 'off',
  });
  const element = el(
    'div',
    { class: 'editor' },
    el('div', { class: 'editor-flaeche' }, el('pre', { class: 'editor-farbe', 'aria-hidden': 'true' }, farbe), feld),
  );

  // Das Leerzeichen nach einem Zeilenumbruch am Ende hält die leere letzte Zeile sichtbar.
  const zeichnen = () => einfaerben(farbe, feld.value.endsWith('\n') ? `${feld.value} ` : feld.value);

  const ersetzen = ({ von, bis, text, start, ende }) => {
    feld.setSelectionRange(von, bis);
    // execCommand erhält »Rückgängig«; setRangeText ist der Ersatz, falls es fehlt.
    const ok = text ? document.execCommand('insertText', false, text) : document.execCommand('delete');
    if (!ok) {
      feld.setRangeText(text, von, bis);
      feld.dispatchEvent(new Event('input'));
    }
    feld.setSelectionRange(start, ende);
  };

  // Nach Esc verlässt Tab das Feld, statt einzurücken.
  let tabFrei = false;

  feld.addEventListener('keydown', (ereignis) => {
    if (ereignis.isComposing) return;
    const { value, selectionStart: start, selectionEnd: ende } = feld;

    if (ereignis.key === 'Enter' && (ereignis.ctrlKey || ereignis.metaKey)) {
      ereignis.preventDefault();
      beiStart();
    } else if (ereignis.key === 'Escape') {
      tabFrei = true;
    } else if (ereignis.key === 'Tab' && !ereignis.ctrlKey && !ereignis.altKey) {
      if (tabFrei) return;
      ereignis.preventDefault();
      const aenderung = (ereignis.shiftKey ? ausruecken : einruecken)(value, start, ende);
      if (aenderung.text !== value.slice(aenderung.von, aenderung.bis)) ersetzen(aenderung);
    } else if (ereignis.key === 'Enter' && !ereignis.shiftKey) {
      ereignis.preventDefault();
      ersetzen(neueZeile(value, start, ende));
    } else if (ereignis.key !== 'Shift') {
      tabFrei = false;
    }
  });
  feld.addEventListener('blur', () => (tabFrei = false));
  feld.addEventListener('input', () => {
    zeichnen();
    beiAenderung(feld.value);
  });

  const setzen = (neu) => {
    feld.value = neu;
    zeichnen();
  };
  setzen(code);

  return { element, setzen, wert: () => feld.value };
}
