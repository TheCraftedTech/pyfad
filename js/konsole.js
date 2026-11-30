// Die Konsole eines Beispiels: zeigt Ausgaben an und nimmt Eingaben entgegen.
import { el } from './dom.js';
import { aufteilen, zerlegerErstellen, GRENZEN } from './steuerzeichen.js';

const ABSTAND_UNTEN = 16;

/**
 * @param {object} [optionen]
 * @param {boolean} [optionen.seiteMitfuehren] Die Konsole wächst unbegrenzt, und die Seite scrollt mit.
 */
export function konsoleErstellen({ seiteMitfuehren = false } = {}) {
  const element = el('pre', { class: 'ausgabe', tabindex: '0', 'aria-label': 'Konsole', hidden: true });
  const hinweis = el('span', { class: 'konsole-hinweis' }, '… ältere Ausgabe ausgeblendet …\n');
  let zerlegen = zerlegerErstellen();
  let warteschlange = [];
  let bild = 0;
  let eingabeZeile = null;

  // Die Ausgabe liegt in kleinen Blöcken, damit alte Teile billig entfernt werden können.
  let bloecke = [];
  let zeichen = 0;
  let zeilen = 0;

  /* ── Mitscrollen ──────────────────────────────────────────────────── */
  let folgen = true;
  let letzteHoehe = window.scrollY;
  const unterkante = () => element.parentElement.getBoundingClientRect().bottom;

  if (seiteMitfuehren) {
    // Wer hochscrollt, will lesen; wer wieder unten ankommt, will weiter folgen.
    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < letzteHoehe - 2) folgen = false;
        else if (unterkante() <= window.innerHeight + 40) folgen = true;
        letzteHoehe = window.scrollY;
      },
      { passive: true },
    );
  }

  const nachfuehren = () => {
    if (!seiteMitfuehren) return;
    const ueberstand = unterkante() - window.innerHeight + ABSTAND_UNTEN;
    if (folgen && ueberstand > 0) window.scrollBy({ top: ueberstand, behavior: 'instant' });
    letzteHoehe = window.scrollY;
  };

  /* ── Inhalt ───────────────────────────────────────────────────────── */
  const entfernen = (block) => {
    block.span.remove();
    zeichen -= block.zeichen;
    zeilen -= block.zeilen;
  };

  const alleEntfernen = () => {
    element.replaceChildren();
    bloecke = [];
    zeichen = 0;
    zeilen = 0;
    eingabeZeile = null;
  };

  const zeileLoeschen = () => {
    while (bloecke.length) {
      const block = bloecke.at(-1);
      const text = block.span.textContent;
      const bleibt = text.lastIndexOf('\n') + 1;
      if (bleibt) {
        block.span.textContent = text.slice(0, bleibt);
        zeichen -= block.zeichen - bleibt;
        block.zeichen = bleibt;
        return;
      }
      entfernen(bloecke.pop());
    }
  };

  const anhaengen = (art, text) => {
    for (const teil of aufteilen(text)) {
      let block = bloecke.at(-1);
      if (
        block?.art !== art ||
        block.zeichen + teil.text.length > GRENZEN.blockZeichen ||
        block.zeilen + teil.zeilen > GRENZEN.blockZeilen
      ) {
        block = { art, span: el('span', { 'data-art': art }), zeichen: 0, zeilen: 0 };
        element.insertBefore(block.span, eingabeZeile);
        bloecke.push(block);
      }
      block.span.append(teil.text);
      block.zeichen += teil.text.length;
      block.zeilen += teil.zeilen;
      zeichen += teil.text.length;
      zeilen += teil.zeilen;
    }
    // Wie ein Terminal: Die ältesten Zeilen fallen heraus, das Programm läuft weiter.
    while (bloecke.length > 1 && (zeichen > GRENZEN.zeichen || zeilen > GRENZEN.zeilen)) {
      entfernen(bloecke.shift());
      if (!hinweis.isConnected) element.prepend(hinweis);
    }
  };

  // Ausgaben sammeln und höchstens einmal pro Bild anzeigen.
  const anzeigen = () => {
    cancelAnimationFrame(bild);
    bild = 0;
    if (!warteschlange.length) return;
    element.hidden = false;
    const unten = element.scrollHeight - element.scrollTop - element.clientHeight < 8;
    for (const { art, schritt } of warteschlange) {
      if (schritt.op === 'leeren') alleEntfernen();
      else if (schritt.op === 'zeile') zeileLoeschen();
      else anhaengen(art, schritt.text);
    }
    warteschlange = [];
    if (unten) element.scrollTop = element.scrollHeight;
    nachfuehren();
  };

  const eingabeEntfernen = () => {
    eingabeZeile?.remove();
    eingabeZeile = null;
  };

  return {
    element,
    anzeigen,
    nachfuehren,
    schreiben(art, text) {
      for (const schritt of zerlegen(text)) warteschlange.push({ art, schritt });
      // In einem Hintergrund-Tab gibt es keine Bilder; dann darf sich nichts anstauen.
      if (warteschlange.length > 2000) anzeigen();
      else bild ||= requestAnimationFrame(anzeigen);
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
        // Der Fokus bleibt in der Konsole, ohne sie nach jeder Antwort zu umrahmen.
        element.dataset.still = '';
        element.addEventListener('blur', () => delete element.dataset.still, { once: true });
        element.focus({ preventScroll: true });
        nachfuehren();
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
      // Das Programm braucht eine Antwort: das Feld in jedem Fall zeigen.
      folgen = true;
      feld.focus({ preventScroll: seiteMitfuehren });
      nachfuehren();
    },
    eingabeEntfernen,
    leeren() {
      cancelAnimationFrame(bild);
      bild = 0;
      warteschlange = [];
      zerlegen = zerlegerErstellen();
      alleEntfernen();
      element.hidden = true;
      folgen = true;
      // Wird die Seite dadurch kürzer, ist das kein Hochscrollen des Nutzers.
      letzteHoehe = window.scrollY;
    },
    istLeer: () => element.textContent === '',
  };
}
