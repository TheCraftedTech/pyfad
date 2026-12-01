// Erzeugt Icons, Vorschaubilder (1200 × 630) und Screenshots. Aufruf: npm run bilder
// Braucht Edge oder Chrome und für die Screenshots eine Internetverbindung (Python wird geladen).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import rohdaten from '../lektionen/index.js';
import { adresse, aufbereiten } from '../js/inhalte.js';
import { browserStarten, serverStarten, warten } from './browser.mjs';

const wurzel = fileURLToPath(new URL('..', import.meta.url));
const { lektionen } = aufbereiten(rohdaten);
const logo = readFileSync(join(wurzel, 'assets', 'favicon.svg'), 'utf8');
const logoUri = `data:image/svg+xml;base64,${Buffer.from(logo).toString('base64')}`;

const speichern = (pfad, daten) => {
  const ziel = join(wurzel, 'assets', pfad);
  mkdirSync(dirname(ziel), { recursive: true });
  writeFileSync(ziel, daten);
  console.log(`assets/${pfad}`);
};

/** Eine ICO-Datei darf ein PNG enthalten: Kopf, ein Verzeichniseintrag, dann das Bild. */
function alsIco(png, kante) {
  const kopf = Buffer.alloc(22);
  kopf.writeUInt16LE(1, 2); // Typ: Icon
  kopf.writeUInt16LE(1, 4); // Anzahl Bilder
  kopf.writeUInt8(kante, 6);
  kopf.writeUInt8(kante, 7);
  kopf.writeUInt16LE(1, 10); // Farbebenen
  kopf.writeUInt16LE(32, 12); // Bit je Pixel
  kopf.writeUInt32LE(png.length, 14);
  kopf.writeUInt32LE(22, 18); // Beginn des Bildes
  return Buffer.concat([kopf, png]);
}

const sicher = (text) => text.replace(/[&<>]/g, (z) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[z]);

function vorschau(basis, { zeile, titel, schilder }) {
  return `<!doctype html><meta charset="utf-8"><base href="${basis}">
<link rel="stylesheet" href="css/style.css">
<style>
  body { width: 1200px; height: 630px; overflow: hidden; background: #10232a; color: #eef6f4; }
  .rahmen { position: relative; display: flex; flex-direction: column; justify-content: space-between; height: 630px; padding: 64px 72px; }
  svg.weg { position: absolute; right: 0; top: 0; }
  .marke-zeile { display: flex; align-items: center; gap: 22px; font-size: 44px; font-weight: 800; }
  .marke-zeile img { width: 84px; height: 84px; outline: 2px solid #27444c; border-radius: 20px; }
  .oben { font: 500 24px var(--mono); color: #f2c200; margin-bottom: 14px; }
  h1 { max-width: 960px; font-size: ${titel.length > 30 ? 66 : 80}px; color: #fff; }
  ul { display: flex; flex-wrap: wrap; gap: 14px; max-width: 1040px; max-height: 134px; overflow: hidden; }
  li { padding: 9px 20px; border: 2px solid #35565f; border-radius: 10px; font: 500 24px/1.5 var(--mono); }
</style>
<div class="rahmen">
  <svg class="weg" width="420" height="360" viewBox="0 0 420 360" fill="none">
    <path d="M470 40H300c-50 0-50 80 0 80h30c50 0 50 80 0 80h-20" stroke="#f2c200" stroke-width="12" stroke-linecap="round" opacity=".35"/>
    <circle cx="300" cy="200" r="17" fill="#10232a" stroke="#f2c200" stroke-width="10"/>
  </svg>
  <div class="marke-zeile"><img src="${logoUri}" alt="">Pyfad</div>
  <div><p class="oben">${sicher(zeile)}</p><h1>${sicher(titel)}</h1></div>
  <ul>${schilder.map((s) => `<li>${sicher(s)}</li>`).join('')}</ul>
</div>`;
}

const server = await serverStarten();
const browser = await browserStarten();
try {
  await browser.senden('Page.enable');
  await browser.schema('light');

  /** Zeigt eigenes HTML unter der Adresse des Servers an und fotografiert es. */
  const zeichnen = async (html, breite, hoehe) => {
    await browser.groesse(breite, hoehe);
    await browser.senden('Page.navigate', { url: `${server.adresse}leer` });
    await warten(150);
    const { frameTree } = await browser.senden('Page.getFrameTree');
    await browser.senden('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
    await browser.bisWahr('[...document.images].every((b) => b.complete) && document.fonts.status === "loaded"');
    await warten(250);
    return browser.bild();
  };

  // Icons. Der transparente Hintergrund lässt die runden Ecken frei.
  await browser.senden('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  const icon = (kante, quelle = logoUri) =>
    zeichnen(`<body style="margin:0"><img src="${quelle}" style="display:block;width:${kante}px;height:${kante}px">`, kante, kante);
  for (const kante of [192, 512]) speichern(`icons/icon-${kante}.png`, await icon(kante));
  speichern('icons/favicon.ico', alsIco(await icon(48), 48));
  // Apple rundet selbst ab und braucht deshalb eine volle Fläche.
  const eckig = `data:image/svg+xml;base64,${Buffer.from(logo.replace(' rx="15"', '')).toString('base64')}`;
  speichern('icons/apple-touch-icon.png', await icon(180, eckig));
  await browser.senden('Emulation.setDefaultBackgroundColorOverride');

  // Vorschaubilder für Suchmaschinen und geteilte Links
  const bilder = {
    start: {
      zeile: 'Python-Referenz auf Deutsch',
      titel: 'Python nachschlagen, Lektion für Lektion.',
      schilder: lektionen.map((l) => `${l.nummer} ${l.titel}`),
    },
    spickzettel: {
      zeile: 'Alle Befehle auf einer Seite',
      titel: 'Python-Spickzettel',
      schilder: ['print()', 'if', 'for', 'while', 'def', 'dict', 'class', 'tkinter'],
    },
    konsole: {
      zeile: 'Ohne Installation',
      titel: 'Python-Konsole im Browser',
      schilder: ['input()', 'time.sleep()', 'print()', 'live ausführen'],
    },
    moeglichkeiten: {
      zeile: 'Python im Browser',
      titel: 'Was geht in der Konsole?',
      schilder: ['input()', 'time.sleep()', 'Dateien', 'sqlite3', 'numpy', 'micropip', 'requests'],
    },
    ...Object.fromEntries(
      lektionen.map((l) => [
        l.id,
        {
          zeile: `Python · Lektion ${l.nummer}`,
          titel: l.titel,
          schilder: l.eintraege.filter((e) => e.art === 'theorie').map((e) => e.titel),
        },
      ]),
    ),
  };
  for (const [name, angaben] of Object.entries(bilder)) {
    speichern(`social/${name}.png`, await zeichnen(vorschau(server.adresse, angaben), 1200, 630));
  }

  // Screenshots, zum Beispiel für die Landingpage
  const oeffnen = async (pfad) => {
    await browser.senden('Page.navigate', { url: 'about:blank' });
    // Erst weiter, wenn die leere Seite da ist; sonst kann sie die nächste Adresse überholen.
    await browser.bisWahr('location.href === "about:blank"');
    await browser.senden('Page.navigate', { url: server.adresse + pfad });
    await browser.bisWahr('document.documentElement.classList.contains("bereit") && document.fonts.status === "loaded"');
    await browser.js('sessionStorage.clear(); localStorage.clear()');
    await warten(1500);
  };
  const fertig = (zustand) =>
    browser.bisWahr(`document.querySelector('.ergebnis[data-zustand="${zustand}"]') !== null`, 90_000);
  const foto = async (name) => {
    await warten(600);
    speichern(`screenshots/${name}.png`, await browser.bild());
  };

  await browser.groesse(1280, 800, 1.5);
  await oeffnen('');
  await foto('uebersicht');

  /** Führt in einer Lektion das erste Beispiel aus, das ohne Eingabe durchläuft. */
  const beispielZeigen = async (lektion) => {
    const eintrag = lektion.eintraege.find((x) => x.art === 'theorie' && !x.beispiel.includes('input('));
    await oeffnen(adresse(lektion.id, eintrag.id));
    await browser.js(`document.querySelector('#${eintrag.id} .knopf-start').click()`);
    await fertig('ok');
  };

  await beispielZeigen(lektionen[0]);
  await foto('lektion');

  await oeffnen('konsole/');
  await browser.js(`document.querySelector('.knopf-start').click()`);
  await fertig('frage');
  await browser.senden('Input.insertText', { text: 'Ada' });
  // Ohne den Footer ist kein Teil angeschnitten.
  await browser.js(`document.querySelector('.fuss').hidden = true`);
  await foto('konsole');

  // Eine gelöste Aufgabe
  const aufgabe = lektionen[1].eintraege.find((e) => e.id === 'aufgabe-drei-versuche') ?? null;
  if (aufgabe) {
    await oeffnen(adresse(lektionen[1].id, aufgabe.id));
    await browser.js(`(() => { const f = document.querySelector('#${aufgabe.id} .editor-feld'); f.value = ${JSON.stringify(aufgabe.loesung)}; f.dispatchEvent(new Event('input')); document.querySelector('#${aufgabe.id} .knopf-pruefen').click(); })()`);
    await browser.bisWahr(`document.querySelector('#${aufgabe.id} .pruefung')?.dataset.zustand === 'richtig'`, 90_000);
    await browser.js(`document.querySelector('#${aufgabe.id} .pruefung').scrollIntoView({ block: 'end' })`);
    await foto('aufgabe');
  }

  // Ein Fenster-Programm
  const fensterLektion = lektionen.find((l) => l.eintraege.some((e) => e.id === 'projekt-taschenrechner'));
  if (fensterLektion) {
    await oeffnen(adresse(fensterLektion.id, 'projekt-taschenrechner'));
    await browser.js(`document.querySelector('#projekt-taschenrechner .knopf-start').click()`);
    await browser.bisWahr(`document.querySelector('#projekt-taschenrechner .tk-button') !== null`, 90_000);
    for (const taste of ['7', '*', '6', '=']) {
      await browser.js(`[...document.querySelectorAll('#projekt-taschenrechner .tk-button')].find((b) => b.textContent === '${taste}').click()`);
      await warten(250);
    }
    await browser.js(`document.querySelector('#projekt-taschenrechner .fenster-bereich').scrollIntoView({ block: 'center' })`);
    await foto('fenster');
  }

  // Die Suche
  await oeffnen('');
  await browser.js(`document.querySelector('[data-suche-oeffnen]').click()`);
  await browser.senden('Input.insertText', { text: 'Schleife' });
  await foto('suche');

  await browser.schema('dark');
  await beispielZeigen(lektionen[1]);
  await foto('dunkel');

  await browser.schema('light');
  await browser.groesse(390, 800, 2, true);
  await oeffnen(adresse(lektionen[0].id));
  await foto('handy');
} finally {
  await browser.beenden();
  server.beenden();
}
