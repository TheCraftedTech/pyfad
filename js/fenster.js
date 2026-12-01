// Zeichnet die Fenster des tkinter-Nachbaus (py/tkinter) und meldet Klicks an Python zurück.
import { el } from './dom.js';

const SVG = 'http://www.w3.org/2000/svg';

/** Tk-Farbnamen, die CSS nicht kennt (`gray80`). */
const farbe = (wert) => {
  const grau = /^gr[ae]y(\d{1,3})$/i.exec(wert ?? '');
  return grau ? `hsl(0 0% ${Math.min(100, Number(grau[1]))}%)` : wert;
};

/** `("Arial", 14, "bold")` kommt als Liste an, `"Arial 14"` als Text. */
function schrift(element, font) {
  if (!font) return;
  const teile = Array.isArray(font) ? font.map(String) : String(font).split(' ');
  const [familie, groesse, ...stil] = teile;
  element.style.fontFamily = `${JSON.stringify(familie)}, system-ui, sans-serif`;
  if (Number(groesse)) element.style.fontSize = `${Math.abs(Number(groesse)) * (Number(groesse) < 0 ? 1 : 1.333)}px`;
  if (stil.join(' ').includes('bold')) element.style.fontWeight = '700';
  if (stil.join(' ').includes('italic')) element.style.fontStyle = 'italic';
}

const paar = (wert) => (Array.isArray(wert) ? wert : [wert ?? 0, wert ?? 0]);

export function fensterErstellen(beiEreignis) {
  const element = el('div', { class: 'fenster-bereich', hidden: true });
  const knoten = new Map(); // Widget-Nummer → { element, eingabe }

  const werte = () =>
    Object.fromEntries(
      [...knoten]
        .filter(([, k]) => k.eingabe)
        .map(([id, k]) => [id, k.eingabe.type === 'checkbox' ? k.eingabe.checked : k.eingabe.value]),
    );
  const melden = (ereignis) => beiEreignis({ ...ereignis, werte: werte() });

  function erzeugen(w) {
    const { id, typ } = w;
    if (typ === 'Button') {
      const knopf = el('button', { type: 'button', onclick: () => melden({ art: 'klick', id }) });
      return { element: knopf };
    }
    if (typ === 'Entry') {
      const feld = el('input', { type: 'text', 'aria-label': 'Eingabefeld des Fensters' });
      feld.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') melden({ art: 'taste', id, taste: '<Return>' });
      });
      return { element: feld, eingabe: feld };
    }
    if (typ === 'Checkbutton') {
      const haken = el('input', { type: 'checkbox' });
      haken.addEventListener('change', () => melden({ art: 'klick', id }));
      return { element: el('label', {}, haken, el('span')), eingabe: haken };
    }
    if (typ === 'Scale') {
      const regler = el('input', { type: 'range', 'aria-label': 'Schieberegler' });
      const zahl = el('output');
      regler.addEventListener('input', () => (zahl.textContent = regler.value));
      regler.addEventListener('change', () => melden({ art: 'regler', id }));
      return { element: el('span', {}, zahl, regler), eingabe: regler };
    }
    if (typ === 'Canvas') {
      const flaeche = document.createElementNS(SVG, 'svg');
      flaeche.addEventListener('click', (e) => {
        const r = flaeche.getBoundingClientRect();
        melden({ art: 'canvas', id, x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top) });
      });
      return { element: flaeche };
    }
    return { element: el(typ === 'Frame' ? 'div' : 'span') };
  }

  function zeichnen(flaeche, figuren) {
    flaeche.replaceChildren(
      ...figuren.map(({ art, punkte, opt }) => {
        const [x1, y1, x2, y2] = punkte;
        const namen = { rectangle: 'rect', oval: 'ellipse', line: 'polyline', text: 'text', polygon: 'polygon' };
        const form = document.createElementNS(SVG, namen[art]);
        const setze = (paare) => Object.entries(paare).forEach(([k, v]) => form.setAttribute(k, v));
        const rand = farbe(opt.outline ?? 'black');
        const fuellung = farbe(opt.fill);
        const breite = opt.width ?? 1;
        if (art === 'rectangle') {
          setze({ x: Math.min(x1, x2), y: Math.min(y1, y2), width: Math.abs(x2 - x1), height: Math.abs(y2 - y1) });
        } else if (art === 'oval') {
          setze({ cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, rx: Math.abs(x2 - x1) / 2, ry: Math.abs(y2 - y1) / 2 });
        } else if (art === 'text') {
          setze({ x: x1, y: y1, 'text-anchor': 'middle', 'dominant-baseline': 'middle' });
          form.textContent = opt.text ?? '';
          schrift(form, opt.font);
        } else {
          setze({ points: punkte.join(' ') });
        }
        if (art === 'line') setze({ fill: 'none', stroke: fuellung || 'black', 'stroke-width': breite });
        else if (art === 'text') setze({ fill: fuellung || 'black' });
        else setze({ fill: fuellung || 'none', stroke: rand || 'none', 'stroke-width': breite });
        return form;
      }),
    );
  }

  function aktualisieren(w) {
    let k = knoten.get(w.id);
    if (!k) {
      k = erzeugen(w);
      k.element.classList.add('tk', `tk-${w.typ.toLowerCase()}`);
      knoten.set(w.id, k);
    }
    const { element: ziel, eingabe } = k;
    const o = w.opt;
    ziel.style.background = farbe(o.bg ?? o.background) ?? '';
    ziel.style.color = farbe(o.fg ?? o.foreground) ?? '';
    schrift(ziel, o.font);

    if (w.typ === 'Label' || w.typ === 'Button') {
      ziel.textContent = o.text ?? '';
      if (o.width) ziel.style.minWidth = `${o.width}ch`;
      if (w.typ === 'Button') ziel.disabled = o.state === 'disabled';
    } else if (w.typ === 'Entry') {
      if (eingabe.value !== w.wert) eingabe.value = w.wert;
      eingabe.size = o.width ?? 20;
      eingabe.disabled = o.state === 'disabled';
      eingabe.type = o.show ? 'password' : 'text';
    } else if (w.typ === 'Checkbutton') {
      ziel.lastChild.textContent = o.text ?? '';
      eingabe.checked = Boolean(w.wert);
    } else if (w.typ === 'Scale') {
      eingabe.min = o.from_ ?? 0;
      eingabe.max = o.to ?? 100;
      eingabe.value = w.wert;
      ziel.firstChild.textContent = eingabe.value;
    } else if (w.typ === 'Canvas') {
      ziel.setAttribute('width', o.width ?? 380);
      ziel.setAttribute('height', o.height ?? 270);
      ziel.style.background = farbe(o.bg ?? o.background) ?? 'white';
      zeichnen(ziel, w.figuren);
    } else if (w.typ === 'Frame') {
      anordnen(ziel, w.kinder);
    }
    return ziel;
  }

  const abstaende = (ziel, layout) => {
    const [links, rechts] = paar(layout.padx);
    const [oben, unten] = paar(layout.pady);
    ziel.style.margin = `${oben}px ${rechts}px ${unten}px ${links}px`;
  };

  /** Bildet pack() mit verschachtelten Reihen und Spalten nach, grid() mit CSS-Grid. */
  function anordnen(behaelter, kinder) {
    behaelter.replaceChildren();
    const raster = kinder.some((w) => w.layout?.art === 'grid');
    behaelter.classList.toggle('tk-raster', raster);
    let ebene = behaelter;
    let seite = null;

    for (const w of kinder) {
      if (!w.layout) continue; // ohne pack(), grid() oder place() bleibt ein Widget unsichtbar
      const ziel = aktualisieren(w);
      const l = w.layout;
      ziel.style.gridArea = '';
      ziel.style.position = '';
      abstaende(ziel, l);
      if (l.art === 'grid') {
        ziel.style.gridRow = `${(l.row ?? 0) + 1} / span ${l.rowspan ?? 1}`;
        ziel.style.gridColumn = `${(l.column ?? 0) + 1} / span ${l.columnspan ?? 1}`;
        const haften = String(l.sticky ?? '').toLowerCase();
        ziel.style.justifySelf =
          haften.includes('w') && haften.includes('e') ? 'stretch' : haften.includes('w') ? 'start' : haften.includes('e') ? 'end' : 'center';
        ebene.append(ziel);
      } else if (l.art === 'place') {
        ziel.style.position = 'absolute';
        ziel.style.left = `${l.x ?? 0}px`;
        ziel.style.top = `${l.y ?? 0}px`;
        behaelter.append(ziel);
      } else {
        const neu = l.side ?? 'top';
        if (neu !== seite) {
          const huelle = el('div', { class: `tk-pack tk-${neu}` });
          ebene.append(huelle);
          ebene = huelle;
          seite = neu;
        }
        const fuellen = l.fill ?? '';
        const quer = neu === 'left' || neu === 'right' ? fuellen === 'y' : fuellen === 'x';
        ziel.style.alignSelf = quer || fuellen === 'both' ? 'stretch' : '';
        ebene.append(ziel);
      }
    }
  }

  const titel = el('span');
  const inhalt = el('div', { class: 'fenster-inhalt' });
  const dialog = el('div', { class: 'fenster-dialog', hidden: true });
  const fenster = el(
    'div',
    { class: 'fenster', role: 'group' },
    el(
      'div',
      { class: 'fenster-leiste' },
      titel,
      el(
        'button',
        { type: 'button', 'aria-label': 'Fenster schließen', onclick: () => melden({ art: 'schliessen' }) },
        '×',
      ),
    ),
    inhalt,
    dialog,
  );
  element.append(fenster);

  return {
    element,
    /** @param {object | null} baum `null` bedeutet: Das Fenster wurde geschlossen. */
    zeigen(baum) {
      if (!baum) return this.leeren();
      element.hidden = false;
      titel.textContent = baum.titel;
      inhalt.style.width = baum.breite ? `${baum.breite}px` : '';
      inhalt.style.minHeight = baum.hoehe ? `${baum.hoehe}px` : '';
      inhalt.style.background = farbe(baum.bg) ?? '';
      // Das Verschieben von Elementen nimmt ihnen den Fokus: merken und zurückgeben.
      const fokus = element.contains(document.activeElement) ? document.activeElement : null;
      anordnen(inhalt, baum.kinder);
      fokus?.focus({ preventScroll: true });

      dialog.hidden = !baum.dialog;
      if (baum.dialog) {
        const { art, titel: kopf, text } = baum.dialog;
        const antwort = (wert) => () => melden({ art: 'dialog', antwort: wert });
        const knoepfe =
          art === 'frage'
            ? [el('button', { type: 'button', onclick: antwort(true) }, 'Ja'), el('button', { type: 'button', onclick: antwort(false) }, 'Nein')]
            : [el('button', { type: 'button', onclick: antwort(true) }, 'OK')];
        dialog.replaceChildren(
          el('div', { role: 'alertdialog', 'aria-label': kopf }, el('strong', {}, kopf), el('p', {}, text), el('div', {}, knoepfe)),
        );
        dialog.querySelector('button').focus();
      }
    },
    leeren() {
      element.hidden = true;
      knoten.clear();
      inhalt.replaceChildren();
    },
  };
}
