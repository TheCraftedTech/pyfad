// Zusätze einer Aufgabe: Lösung prüfen, Tipps in Schritten und die Musterlösung.
import { el, mitCode } from './dom.js';
import { einfaerben } from './highlight.js';
import { bewerten, istLeer } from './pruefen.js';
import { probelauf } from './python.js';
import { fortschritt } from './fortschritt.js';

/**
 * @returns {(code: () => string) => { knoepfe: HTMLElement[], bereich: HTMLElement, pruefen?: () => void }}
 */
export function aufgabenWerkzeuge({ eintrag, schluessel }) {
  return (code) => {
    const ergebnis = el('div', { class: 'pruefung', role: 'status', hidden: true });
    const tippListe = el('ol', { class: 'tipps', hidden: true });
    const loesungBlock = el('div', { class: 'loesung', hidden: true });
    let tipps = 0;
    let laeuft = false;

    const tippKnopf =
      eintrag.tipps.length > 0 &&
      el(
        'button',
        {
          type: 'button',
          class: 'knopf',
          onclick: () => {
            tippListe.append(el('li', {}, mitCode(eintrag.tipps[tipps++])));
            tippListe.hidden = false;
            if (tipps === eintrag.tipps.length) tippKnopf.hidden = true;
            else tippKnopf.textContent = `Noch ein Tipp (${tipps}/${eintrag.tipps.length})`;
          },
        },
        'Tipp zeigen',
      );

    const loesungKnopf =
      eintrag.loesung &&
      el(
        'button',
        {
          type: 'button',
          class: 'knopf',
          // Erst selbst versuchen: Die Lösung gibt es nach der ersten Prüfung.
          disabled: Boolean(eintrag.pruefung) && !fortschritt.geschafft(schluessel),
          title: 'Verfügbar, nachdem du deine Lösung einmal geprüft hast.',
          onclick: () => {
            if (!loesungBlock.childElementCount) {
              const ziel = el('code');
              einfaerben(ziel, eintrag.loesung);
              loesungBlock.append(
                el('h3', {}, 'So kann man es lösen'),
                el('pre', { class: 'syntax' }, ziel),
                el('p', {}, 'Es gibt viele richtige Wege. Deine Lösung darf anders aussehen.'),
              );
            }
            loesungBlock.hidden = !loesungBlock.hidden;
            loesungKnopf.textContent = loesungBlock.hidden ? 'Musterlösung' : 'Lösung ausblenden';
          },
        },
        'Musterlösung',
      );

    const melden = (zustand, titel, punkte = []) => {
      ergebnis.hidden = false;
      ergebnis.dataset.zustand = zustand;
      ergebnis.replaceChildren(
        el('p', {}, el('strong', {}, titel)),
        el('ul', {}, punkte.map((p) => el('li', { class: p.ok ? 'ok' : 'offen' }, p.text))),
      );
    };

    async function pruefen() {
      if (laeuft) return;
      const loesung = code();
      if (istLeer(loesung)) return melden('offen', 'Schreib zuerst dein Programm in das Code-Feld.');
      laeuft = true;
      pruefKnopf.disabled = true;
      melden('laeuft', 'Dein Programm wird geprüft …');

      const laeufe = [];
      for (const fall of eintrag.pruefung.faelle) {
        const lauf = await probelauf(loesung, fall);
        if (['belegt', 'gestoppt', 'ladefehler', 'absturz'].includes(lauf.grund)) {
          laeuft = false;
          pruefKnopf.disabled = false;
          return melden(
            'offen',
            lauf.grund === 'belegt'
              ? 'Ein Programm läuft noch. Beende es und prüfe dann erneut.'
              : 'Die Prüfung konnte nicht laufen. Prüfe die Internetverbindung und versuch es erneut.',
          );
        }
        laeufe.push(lauf);
        if (lauf.grund === 'zeitlimit') break;
      }
      // Nach einem Abbruch wegen Endlosschleife zählen die übrigen Fälle als nicht gelaufen.
      while (laeufe.length < eintrag.pruefung.faelle.length) laeufe.push(laeufe.at(-1));

      const { bestanden, punkte } = bewerten(eintrag.pruefung, loesung, laeufe);
      if (bestanden) fortschritt.merken(schluessel);
      melden(
        bestanden ? 'richtig' : 'falsch',
        bestanden ? 'Geschafft! Alle Prüfungen sind bestanden.' : 'Fast. Das fehlt noch:',
        bestanden ? punkte : punkte.filter((p) => !p.ok),
      );
      if (loesungKnopf) loesungKnopf.disabled = false;
      laeuft = false;
      pruefKnopf.disabled = false;
    }

    const pruefKnopf =
      eintrag.pruefung &&
      el(
        'button',
        { type: 'button', class: 'knopf knopf-pruefen', title: 'Strg + Umschalt + Enter', onclick: pruefen },
        'Lösung prüfen',
      );

    return {
      knoepfe: [tippKnopf, loesungKnopf, pruefKnopf].filter(Boolean),
      bereich: el('div', { class: 'aufgabe-hilfen' }, ergebnis, tippListe, loesungBlock),
      pruefen: eintrag.pruefung ? pruefen : undefined,
    };
  };
}
