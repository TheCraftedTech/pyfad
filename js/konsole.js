// Die Konsole eines Beispiels: zeigt Ausgaben an und nimmt Eingaben entgegen.
import { el } from './dom.js';
import { zerlegerErstellen } from './steuerzeichen.js';

export function konsoleErstellen() {
  const element = el('pre', { class: 'ausgabe', tabindex: '0', 'aria-label': 'Konsole', hidden: true });
  let zerlegen = zerlegerErstellen();
  let warteschlange = [];
  let bild = 0;
  let eingabeZeile = null;

  const zeileLoeschen = () => {
    while (element.lastChild) {
      const text = element.lastChild.textContent;
      const umbruch = text.lastIndexOf('\n');
      if (umbruch !== -1) {
        element.lastChild.textContent = text.slice(0, umbruch + 1);
        return;
      }
      element.lastChild.remove();
    }
  };

  const anhaengen = (art, text) => {
    const letzter = element.lastElementChild;
    if (letzter?.dataset.art === art) letzter.append(text);
    else element.append(el('span', { 'data-art': art }, text));
  };

  // Ausgaben sammeln und höchstens einmal pro Bild anzeigen.
  const anzeigen = () => {
    cancelAnimationFrame(bild);
    bild = 0;
    if (!warteschlange.length) return;
    element.hidden = false;
    const unten = element.scrollHeight - element.scrollTop - element.clientHeight < 8;
    for (const { art, schritt } of warteschlange) {
      if (schritt.op === 'leeren') element.replaceChildren();
      else if (schritt.op === 'zeile') zeileLoeschen();
      else anhaengen(art, schritt.text);
    }
    warteschlange = [];
    if (unten) element.scrollTop = element.scrollHeight;
  };

  const eingabeEntfernen = () => {
    eingabeZeile?.remove();
    eingabeZeile = null;
  };

  return {
    element,
    anzeigen,
    schreiben(art, text) {
      for (const schritt of zerlegen(text)) warteschlange.push({ art, schritt });
      bild ||= requestAnimationFrame(anzeigen);
    },
    /** Zeigt eine Eingabezeile hinter der letzten Ausgabe. `null` bedeutet Strg+D. */
    fragen(beiAntwort) {
      anzeigen();
      eingabeEntfernen();
      element.hidden = false;
      const feld = el('input', {
        type: 'text',
        class: 'konsole-feld',
        'aria-label': 'Eingabe für das Programm, mit Enter senden',
        autocomplete: 'off',
        autocapitalize: 'off',
        autocorrect: 'off',
        spellcheck: 'false',
        enterkeyhint: 'send',
      });
      const senden = (antwort) => {
        eingabeEntfernen();
        anhaengen('eingabe', `${antwort ?? ''}\n`);
        element.focus({ preventScroll: true });
        beiAntwort(antwort);
      };
      feld.addEventListener('keydown', (ereignis) => {
        if (ereignis.isComposing) return;
        if (ereignis.key === 'Enter') {
          ereignis.preventDefault();
          senden(feld.value);
        } else if (ereignis.key.toLowerCase() === 'd' && ereignis.ctrlKey) {
          ereignis.preventDefault();
          senden(null);
        }
      });
      eingabeZeile = el('span', { class: 'konsole-zeile' }, feld);
      element.append(eingabeZeile);
      element.scrollTop = element.scrollHeight;
      feld.focus();
    },
    eingabeEntfernen,
    leeren() {
      cancelAnimationFrame(bild);
      bild = 0;
      warteschlange = [];
      zerlegen = zerlegerErstellen();
      eingabeZeile = null;
      element.replaceChildren();
      element.hidden = true;
    },
    istLeer: () => element.textContent === '',
  };
}
