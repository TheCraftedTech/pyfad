// Baut aus den Lektionsdaten fertige HTML-Seiten, damit Suchmaschinen jede Seite vollständig lesen.
import { adresse, KONSOLE } from '../js/inhalte.js';
import { zerlegen } from '../js/highlight.js';
import { GEHT_NICHT, MOEGLICH } from '../js/moeglichkeiten.js';
import config from './site.config.mjs';

const MARKE = '<!-- Erzeugt von tools/build.mjs. Nicht hier ändern, sondern in lektionen/ oder tools/. -->';
const NAME = 'Pyfad';

const sicher = (text) =>
  String(text).replace(/[&<>"]/g, (z) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[z]);

const mitCode = (text) =>
  text
    .split(/`([^`]+)`/)
    .map((teil, i) => (i % 2 ? `<code>${sicher(teil)}</code>` : sicher(teil)))
    .join('');

const gefaerbt = (code) =>
  zerlegen(code)
    .map(({ typ, text }) => (typ ? `<span class="t-${typ}">${sicher(text)}</span>` : sicher(text)))
    .join('');

const ohneBackticks = (text) => text.replaceAll('`', '');

/** JSON für ein <script>-Element: `<` darf nicht wörtlich vorkommen. */
const alsJson = (daten) => JSON.stringify(daten, null, 2).replaceAll('<', '\\u003c');

const voll = (pfad = '') => new URL(pfad, config.adresse).href;

/** Setzt das Design, bevor die Seite gezeichnet wird (Gegenstück: js/thema.js). */
const THEMA_SKRIPT = `<script>
    (function () {
      var wahl;
      try { wahl = localStorage.getItem('pyfad:thema'); } catch (e) {}
      if (wahl !== 'hell' && wahl !== 'dunkel') wahl = matchMedia('(prefers-color-scheme: dark)').matches ? 'dunkel' : 'hell';
      document.documentElement.setAttribute('data-thema', wahl);
    })();
  </script>`;

const THEMA_KNOPF = `<button type="button" class="thema-knopf" aria-label="Design wechseln"><svg class="mond" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg><svg class="sonne" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/></svg></button>`;

/** Screenshots, die auf Seiten zu sehen sind; sie gehören auch in die Sitemap. */
const SCREENSHOTS = {
  konsole: {
    datei: 'assets/screenshots/konsole.png',
    alt: 'Die freie Python-Konsole von Pyfad: Ein Programm fragt nach dem Namen und wartet auf die Eingabe',
  },
};

const screenshot = (wurzel, { datei, alt }) =>
  `<img class="bild" src="${wurzel}${datei}" width="1920" height="1200" loading="lazy" alt="${sicher(alt)}">`;

function strukturierteDaten(seite) {
  const website = { '@id': `${voll()}#website` };
  const autor = { '@type': 'Person', name: config.autor.name, url: config.autor.adresse };
  const graph = [
    {
      '@type': 'WebSite',
      ...website,
      name: NAME,
      url: voll(),
      inLanguage: 'de',
      author: autor,
    },
    {
      '@type': seite.art,
      '@id': `${voll(seite.pfad)}#seite`,
      url: voll(seite.pfad),
      name: seite.titel,
      description: seite.beschreibung,
      inLanguage: 'de',
      isPartOf: website,
      image: seite.bild,
      author: autor,
      ...seite.zusatz,
    },
  ];
  if (seite.pfad) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [[NAME, ''], ...(seite.ueber ?? []), [seite.kurz, seite.pfad]].map(([name, pfad], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: voll(pfad),
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function kopf(seite, wurzel) {
  const suchmaschine = seite.pfad === null
    ? '<meta name="robots" content="noindex">'
    : `<meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${voll(seite.pfad)}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${NAME}">
  <meta property="og:locale" content="de_DE">
  <meta property="og:title" content="${sicher(seite.titel)}">
  <meta property="og:description" content="${sicher(seite.beschreibung)}">
  <meta property="og:url" content="${voll(seite.pfad)}">
  <meta property="og:image" content="${seite.bild}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${sicher(seite.titel)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${sicher(seite.titel)}">
  <meta name="twitter:description" content="${sicher(seite.beschreibung)}">
  <meta name="twitter:image" content="${seite.bild}">

  <script type="application/ld+json">
${alsJson(strukturierteDaten(seite))}
  </script>`;
  const verifikation =
    seite.pfad === '' && config.googleVerifikation
      ? `\n  <meta name="google-site-verification" content="${sicher(config.googleVerifikation)}">`
      : '';

  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${sicher(seite.titel)}</title>
  <meta name="description" content="${sicher(seite.beschreibung)}">
  <meta name="author" content="${config.autor.name}">${verifikation}
  <meta name="theme-color" content="#10232a">
  ${THEMA_SKRIPT}
  ${suchmaschine}

  <link rel="icon" href="${wurzel}assets/icons/favicon.ico" sizes="48x48">
  <link rel="icon" href="${wurzel}assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="${wurzel}assets/icons/icon-192.png" type="image/png" sizes="192x192">
  <link rel="apple-touch-icon" href="${wurzel}assets/icons/apple-touch-icon.png">
  <link rel="manifest" href="${wurzel}site.webmanifest">
  <link rel="preload" href="${wurzel}assets/fonts/jakarta.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${wurzel}css/style.css">
  <script type="module" src="${wurzel}js/app.js"></script>
</head>`;
}

function seitenleiste(lektionen, wurzel, seite) {
  const stationen = lektionen
    .map((lektion) => {
      const offen = seite.lektion === lektion.id;
      const halte = offen
        ? `
        <ul class="halte">
${lektion.eintraege.map((e) => `          <li${e.art === 'theorie' ? '' : ` class="${e.art}"`}><a href="#${e.id}" data-ziel="${e.id}">${sicher(e.titel)}</a></li>`).join('\n')}
        </ul>`
        : '';
      return `      <li class="station${offen ? ' offen' : ''}">
        <a class="station-link" href="${wurzel}${adresse(lektion.id)}"${offen ? ' aria-current="page"' : ''}><span class="marke" aria-hidden="true">${lektion.nummer}</span><span><span class="nur-vorlesen">Lektion ${lektion.nummer}: </span>${sicher(lektion.titel)}</span></a>${halte}
      </li>`;
    })
    .join('\n');

  return `  <nav id="leiste" class="leiste" aria-label="Lektionen">
    <div class="leiste-kopf">
      <a class="marke-name" href="${wurzel || './'}"><img src="${wurzel}assets/favicon.svg" alt="" width="36" height="36">${NAME}</a>
      ${THEMA_KNOPF}
    </div>
    <div>
      <label class="nur-vorlesen" for="suche">Alle Einträge durchsuchen</label>
      <input id="suche" class="suche" type="search" placeholder="Suchen (Taste /)" autocomplete="off">
    </div>
    <p id="treffer-status" class="treffer-status" role="status"></p>
    <ul id="treffer" class="treffer" hidden></ul>
    <ol id="pfad" class="pfad">
${stationen}
    </ol>
    <div class="leiste-fuss">
      <a class="konsole-link" href="${wurzel}konsole/"${seite.pfad === 'konsole/' ? ' aria-current="page"' : ''}><span aria-hidden="true">&gt;_</span>Freie Konsole</a>
      <a class="hilfe-link" href="${wurzel}konsole/moeglichkeiten/"${seite.pfad === 'konsole/moeglichkeiten/' ? ' aria-current="page"' : ''}>Was geht in der Konsole?</a>
    </div>
  </nav>`;
}

function geruest(lektionen, seite, wurzel, inhalt) {
  return `<!doctype html>
${MARKE}
<html lang="de">
${kopf(seite, wurzel)}
<body data-wurzel="${wurzel}"${seite.lektion ? ` data-lektion="${seite.lektion}"` : ''}${seite.name ? ` data-seite="${seite.name}"` : ''}>
  <a class="sprung" href="#inhalt">Zum Inhalt springen</a>

  <header class="balken">
    <a class="marke-name" href="${wurzel || './'}"><img src="${wurzel}assets/favicon.svg" alt="" width="32" height="32">${NAME}</a>
    <div class="balken-knoepfe">
      ${THEMA_KNOPF}
      <button type="button" class="knopf" id="menue" aria-expanded="false" aria-controls="leiste">Lektionen &amp; Suche</button>
    </div>
  </header>

  <div id="schleier" class="schleier" hidden></div>

${seitenleiste(lektionen, wurzel, seite)}

  <div class="seite">
    <main id="inhalt" tabindex="-1">
${inhalt}
    </main>
    <footer class="fuss">
      <p><a href="${config.quellcode}">Quellcode</a> unter MIT-Lizenz. Python läuft im Browser mit <a href="https://pyodide.org/">Pyodide</a>. Kein offizielles Projekt der Python Software Foundation.</p>
      <iframe data-karte="${config.autor.adresse}business-card.html?powered" title="Powered by TheCraftedTech" loading="lazy" allow="clipboard-write"></iframe>
      <noscript><p><a href="${config.autor.adresse}">Powered by ${config.autor.name}</a></p></noscript>
    </footer>
  </div>
</body>
</html>
`;
}

/** Ausführbarer Block, wie er ohne JavaScript aussieht; app.js ersetzt ihn. */
const beispielPlatz = (attribut, titel, code) => `<div class="beispiel" ${attribut}>
          <div class="beispiel-kopf"><h3>${titel}</h3></div>
          <div class="editor"><pre class="editor-farbe"><code>${gefaerbt(code)}</code></pre></div>
          <noscript><p class="status">Zum Ausführen braucht Pyfad JavaScript.</p></noscript>
        </div>`;

const absaetze = (text) =>
  text
    .split(/\n{2,}/)
    .map((absatz) => `        <p>${mitCode(absatz)}</p>`)
    .join('\n');

const tabelleHtml = ({ kopf, zeilen }) => `        <div class="tabelle"><table>
          <thead><tr>${kopf.map((z) => `<th scope="col">${mitCode(z)}</th>`).join('')}</tr></thead>
          <tbody>
${zeilen.map((zeile) => `            <tr>${zeile.map((z) => `<td>${mitCode(z)}</td>`).join('')}</tr>`).join('\n')}
          </tbody>
        </table></div>`;

/** Theorie-Eintrag, Aufgabe oder Platzhalter, je nach »art«. */
function eintragHtml(eintrag) {
  const { id, art = 'theorie' } = eintrag;
  const teile = [
    art === 'folgt' && '        <p class="folgt">Folgt noch</p>',
    `        <h2 id="titel-${id}"><a href="#${id}">${sicher(eintrag.titel)}</a></h2>`,
    absaetze(eintrag.erklaerung),
    eintrag.punkte?.length &&
      `        <ul class="punkte">\n${eintrag.punkte.map((p) => `          <li>${mitCode(p)}</li>`).join('\n')}\n        </ul>`,
    eintrag.tabelle && tabelleHtml(eintrag.tabelle),
    eintrag.hinweis && `        <p class="merke"><strong>Merke:</strong> ${mitCode(eintrag.hinweis)}</p>`,
    eintrag.syntax &&
      `        <h3>Syntax</h3>\n        <pre class="syntax" tabindex="0"><code>${gefaerbt(eintrag.syntax)}</code></pre>`,
    art !== 'folgt' &&
      `        ${beispielPlatz(`data-eintrag="${id}"`, art === 'aufgabe' ? 'Deine Lösung' : 'Ausprobieren', eintrag.beispiel)}`,
  ];
  return `      <section class="eintrag${art === 'theorie' ? '' : ` ${art}`}" id="${id}" aria-labelledby="titel-${id}">
${teile.filter(Boolean).join('\n')}
      </section>`;
}

function lektionsSeite(lektionen, lektion, bild) {
  const wurzel = '../../';
  const index = lektionen.indexOf(lektion);
  const nachbar = (andere, richtung) =>
    andere
      ? `<a class="nachbar ${richtung}" href="${wurzel}${adresse(andere.id)}"><span>${richtung === 'zurueck' ? 'Vorherige Lektion' : 'Nächste Lektion'}</span><strong>${andere.nummer}. ${sicher(andere.titel)}</strong></a>`
      : '<span></span>';

  const seite = {
    pfad: adresse(lektion.id),
    lektion: lektion.id,
    kurz: lektion.titel,
    titel: lektion.seo.titel,
    beschreibung: lektion.seo.beschreibung,
    bild,
    art: 'LearningResource',
    zusatz: {
      learningResourceType: 'Referenz mit ausführbaren Beispielen',
      isAccessibleForFree: true,
      position: lektion.nummer,
      teaches: lektion.eintraege.filter((e) => e.art === 'theorie').map((e) => e.titel),
      hasPart: lektion.eintraege.filter((e) => e.art !== 'folgt').map((e) => ({
        '@type': 'WebPageElement',
        name: e.titel,
        url: voll(adresse(lektion.id, e.id)),
        description: ohneBackticks(e.erklaerung.split(/\n{2,}/)[0]),
      })),
    },
  };

  return geruest(
    lektionen,
    seite,
    wurzel,
    `      <header class="kopf">
        <p class="wegweiser">Python · Lektion ${lektion.nummer} von ${lektionen.length}</p>
        <h1>${sicher(lektion.titel)}</h1>
        <p class="vorspann">${sicher(lektion.beschreibung)}</p>
      </header>
${lektion.eintraege.map(eintragHtml).join('\n')}
      <nav class="weiter" aria-label="Benachbarte Lektionen">
        ${nachbar(lektionen[index - 1], 'zurueck')}
        ${nachbar(lektionen[index + 1], 'vor')}
      </nav>`,
  );
}

function startSeite(lektionen, bild) {
  const zaehlen = (art) => lektionen.flatMap((l) => l.eintraege).filter((e) => e.art === art).length;
  const seite = {
    pfad: '',
    titel: 'Python-Befehle nachschlagen mit Beispielen – Pyfad',
    beschreibung:
      'Deutsche Python-Referenz nach Lektionen: Befehle kurz erklärt, mit Syntax und Beispielen, die du direkt im Browser ändern und ausführen kannst.',
    bild,
    art: 'CollectionPage',
    zusatz: {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: lektionen.map((l) => ({
          '@type': 'ListItem',
          position: l.nummer,
          name: l.titel,
          url: voll(adresse(l.id)),
        })),
      },
    },
  };
  const karte = lektionen
    .map(
      (l) => `        <li>
          <span class="marke" aria-hidden="true">${l.nummer}</span>
          <h2><a href="${adresse(l.id)}">${sicher(l.titel)}</a></h2>
          <p>${sicher(l.beschreibung)}</p>
          <ul class="schilder">
${l.eintraege.map((e) => `            <li${e.art === 'theorie' ? '' : ` class="${e.art}"`}><a href="${adresse(l.id, e.id)}">${sicher(e.titel)}</a></li>`).join('\n')}
          </ul>
        </li>`,
    )
    .join('\n');

  return geruest(
    lektionen,
    seite,
    '',
    `      <header class="kopf">
        <h1>Python nachschlagen, Lektion für Lektion.</h1>
        <p class="vorspann">${zaehlen('theorie')} Themen und ${zaehlen('aufgabe')} Aufgaben in ${lektionen.length} Lektionen, in der Reihenfolge, in der man sie lernt. Jedes Beispiel kannst du ändern und direkt hier ausführen.</p>
        <div class="aktionen">
          <a class="knopf knopf-start gross" href="${adresse(lektionen[0].id)}">Bei Lektion 1 anfangen</a>
          <a class="knopf" href="konsole/">Freie Konsole öffnen</a>
        </div>
      </header>
      <ol class="karte">
${karte}
      </ol>
      <section class="teaser">
        <h2>Eigener Code in der freien Konsole</h2>
        <p>Python ohne Installation: Programme schreiben, als <code>.py</code> importieren und herunterladen, mit Live-Eingabe. <a href="konsole/moeglichkeiten/">Was geht in der Konsole?</a></p>
        <a href="konsole/">${screenshot('', SCREENSHOTS.konsole)}</a>
      </section>`,
  );
}

function konsolenSeite(lektionen, bild) {
  const seite = {
    pfad: 'konsole/',
    name: 'konsole',
    kurz: 'Konsole',
    titel: 'Python online ausführen: Konsole im Browser – Pyfad',
    beschreibung:
      'Python direkt im Browser ausführen, ohne Installation: .py-Dateien importieren, starten und herunterladen. Mit Live-Eingabe über input() und time.sleep().',
    bild,
    art: 'WebApplication',
    zusatz: {
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Browser',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    },
  };
  return geruest(
    lektionen,
    seite,
    '../',
    `      <header class="kopf">
        <h1>Python-Konsole im Browser</h1>
        <p class="vorspann">Schreib dein Programm oder importiere eine <code>.py</code>-Datei und führe sie aus. Dein Code bleibt in diesem Browser gespeichert. <a href="moeglichkeiten/">Was geht in der Konsole?</a></p>
      </header>
      <div class="spielplatz">
        ${beispielPlatz('data-konsole', 'Dein Programm', KONSOLE.beispiel)}
      </div>`,
  );
}

function moeglichkeitenSeite(lektionen, bild) {
  const wurzel = '../../';
  const seite = {
    pfad: 'konsole/moeglichkeiten/',
    name: 'moeglichkeiten',
    kurz: 'Was geht in der Konsole?',
    ueber: [['Konsole', 'konsole/']],
    titel: 'Python im Browser: Was geht in der Konsole? – Pyfad',
    beschreibung:
      'Was kann die Python-Konsole im Browser? input(), time.sleep(), Dateien, sqlite3, numpy und micropip mit Beispielen zum Ausführen – und was nicht geht.',
    bild,
    art: 'TechArticle',
    zusatz: { headline: 'Was geht in der Python-Konsole im Browser?' },
  };
  return geruest(
    lektionen,
    seite,
    wurzel,
    `      <header class="kopf">
        <h1>Was geht in der Konsole?</h1>
        <p class="vorspann">Hier läuft echtes Python, übersetzt für den Browser. Dein Code wird auf deinem Gerät ausgeführt. Jedes Beispiel kannst du direkt starten.</p>
        <div class="aktionen"><a class="knopf knopf-start gross" href="${wurzel}konsole/">Zur freien Konsole</a></div>
      </header>
      ${screenshot(wurzel, SCREENSHOTS.konsole)}
${MOEGLICH.map(eintragHtml).join('\n')}
      <section class="eintrag" id="dateien-laden">
        <h2><a href="#dateien-laden">Programme importieren und herunterladen</a></h2>
        <p>In der <a href="${wurzel}konsole/">freien Konsole</a> holst du mit <strong>Importieren</strong> eine <code>.py</code>-Datei von deinem Rechner. <strong>Herunterladen</strong> oder <code>Strg</code> + <code>S</code> speichert dein Programm unter dem Namen im Feld <strong>Datei</strong>. Importiert wird immer eine einzelne Datei.</p>
      </section>
      <section class="eintrag" id="geht-nicht">
        <h2><a href="#geht-nicht">Das geht im Browser nicht</a></h2>
        <ul class="liste-nicht">
${GEHT_NICHT.map((g) => `          <li><strong>${sicher(g.titel)}</strong>${mitCode(g.text)}</li>`).join('\n')}
        </ul>
        <p>Außerdem rechnet Python im Browser langsamer als ein installiertes Python.</p>
      </section>`,
  );
}

function nichtGefunden(lektionen) {
  // GitHub Pages zeigt diese Datei unter beliebigen Adressen, deshalb feste Pfade.
  const wurzel = new URL(config.adresse).pathname;
  const seite = { pfad: null, titel: 'Seite nicht gefunden – Pyfad', beschreibung: 'Diese Seite gibt es nicht.' };
  return geruest(
    lektionen,
    seite,
    wurzel,
    `      <header class="kopf">
        <h1>Diese Seite gibt es nicht</h1>
        <p class="vorspann">Vielleicht wurde sie umbenannt. Suche den Befehl oder geh zur Übersicht.</p>
        <div class="aktionen"><a class="knopf knopf-start gross" href="${wurzel}">Zur Übersicht</a></div>
      </header>`,
  );
}

/** Kleine Seite unter einer alten Adresse. Suchmaschinen werten sie als dauerhafte Weiterleitung. */
function weiterleitung(alt, neu) {
  const relativ = '../'.repeat(alt.split('/').length - 1) + neu;
  return `<!doctype html>
${MARKE}
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Diese Seite ist umgezogen – Pyfad</title>
  <link rel="canonical" href="${voll(neu.split('#')[0])}">
  <meta http-equiv="refresh" content="0; url=${relativ}">
</head>
<body>
  <p>Diese Seite ist umgezogen: <a href="${relativ}">weiter zu Pyfad</a></p>
</body>
</html>
`;
}

function sitemap(seiten) {
  const eintraege = seiten
    .map(
      ({ pfad, bilder }) => `  <url>
    <loc>${voll(pfad)}</loc>
    <lastmod>${config.stand}</lastmod>
${bilder.map((bild) => `    <image:image><image:loc>${bild}</image:loc></image:image>`).join('\n')}
  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${eintraege}
</urlset>
`;
}

const manifest = () =>
  `${JSON.stringify(
    {
      name: 'Pyfad – Python-Referenz',
      short_name: NAME,
      lang: 'de',
      start_url: './',
      display: 'browser',
      background_color: '#10232a',
      theme_color: '#10232a',
      icons: [192, 512].map((n) => ({ src: `assets/icons/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
    },
    null,
    2,
  )}\n`;

/**
 * @param {object[]} lektionen aufbereitete Lektionen
 * @param {(name: string) => boolean} bildVorhanden gibt es assets/social/<name>.png?
 * @returns {Map<string, string>} Dateipfad → Inhalt
 */
export function alleDateien(lektionen, bildVorhanden) {
  // Neue Lektionen nutzen das Startbild, bis `npm run bilder` ein eigenes erzeugt hat.
  const bild = (name) => voll(`assets/social/${bildVorhanden(name) ? name : 'start'}.png`);

  return new Map([
    ['index.html', startSeite(lektionen, bild('start'))],
    ...lektionen.map((l) => [`${adresse(l.id)}index.html`, lektionsSeite(lektionen, l, bild(l.id))]),
    ['konsole/index.html', konsolenSeite(lektionen, bild('konsole'))],
    ['konsole/moeglichkeiten/index.html', moeglichkeitenSeite(lektionen, bild('moeglichkeiten'))],
    ['404.html', nichtGefunden(lektionen)],
    ...Object.entries(config.weiterleitungen).map(([alt, neu]) => [`${alt}index.html`, weiterleitung(alt, neu)]),
    [
      'sitemap.xml',
      sitemap([
        { pfad: '', bilder: [bild('start'), voll(SCREENSHOTS.konsole.datei)] },
        ...lektionen.map((l) => ({ pfad: adresse(l.id), bilder: [bild(l.id)] })),
        { pfad: 'konsole/', bilder: [bild('konsole')] },
        { pfad: 'konsole/moeglichkeiten/', bilder: [bild('moeglichkeiten'), voll(SCREENSHOTS.konsole.datei)] },
      ]),
    ],
    ['site.webmanifest', manifest()],
  ]);
}

export { MARKE };
