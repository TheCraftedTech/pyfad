// Baut aus den Lektionsdaten fertige HTML-Seiten, damit Suchmaschinen jede Seite vollständig lesen.
import { adresse, KONSOLE } from '../js/inhalte.js';
import { zerlegen } from '../js/highlight.js';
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
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: NAME, item: voll() },
        { '@type': 'ListItem', position: 2, name: seite.kurz, item: voll(seite.pfad) },
      ],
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
${lektion.eintraege.map((e) => `          <li><a href="#${e.id}" data-ziel="${e.id}">${sicher(e.titel)}</a></li>`).join('\n')}
        </ul>`
        : '';
      return `      <li class="station${offen ? ' offen' : ''}">
        <a class="station-link" href="${wurzel}${adresse(lektion.id)}"${offen ? ' aria-current="page"' : ''}><span class="marke" aria-hidden="true">${lektion.nummer}</span><span><span class="nur-vorlesen">Lektion ${lektion.nummer}: </span>${sicher(lektion.titel)}</span></a>${halte}
      </li>`;
    })
    .join('\n');

  return `  <nav id="leiste" class="leiste" aria-label="Lektionen">
    <a class="marke-name" href="${wurzel || './'}"><img src="${wurzel}assets/favicon.svg" alt="" width="36" height="36">${NAME}</a>
    <div>
      <label class="nur-vorlesen" for="suche">Alle Einträge durchsuchen</label>
      <input id="suche" class="suche" type="search" placeholder="Suchen (Taste /)" autocomplete="off">
    </div>
    <p id="treffer-status" class="treffer-status" role="status"></p>
    <ul id="treffer" class="treffer" hidden></ul>
    <ol id="pfad" class="pfad">
${stationen}
    </ol>
    <a class="konsole-link" href="${wurzel}konsole/"${seite.pfad === 'konsole/' ? ' aria-current="page"' : ''}><span aria-hidden="true">&gt;_</span>Freie Konsole</a>
  </nav>`;
}

function geruest(lektionen, seite, wurzel, inhalt) {
  return `<!doctype html>
${MARKE}
<html lang="de">
${kopf(seite, wurzel)}
<body data-wurzel="${wurzel}"${seite.lektion ? ` data-lektion="${seite.lektion}"` : ''}>
  <a class="sprung" href="#inhalt">Zum Inhalt springen</a>

  <header class="balken">
    <a class="marke-name" href="${wurzel || './'}"><img src="${wurzel}assets/favicon.svg" alt="" width="32" height="32">${NAME}</a>
    <button type="button" class="knopf" id="menue" aria-expanded="false" aria-controls="leiste">Lektionen &amp; Suche</button>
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

function eintragHtml(eintrag) {
  return `      <section class="eintrag" id="${eintrag.id}" aria-labelledby="titel-${eintrag.id}">
        <h2 id="titel-${eintrag.id}"><a href="#${eintrag.id}">${sicher(eintrag.titel)}</a></h2>
${eintrag.erklaerung
  .split(/\n{2,}/)
  .map((absatz) => `        <p>${mitCode(absatz)}</p>`)
  .join('\n')}
        <h3>Syntax</h3>
        <pre class="syntax" tabindex="0"><code>${gefaerbt(eintrag.syntax)}</code></pre>
        ${beispielPlatz(`data-eintrag="${eintrag.id}"`, 'Ausprobieren', eintrag.beispiel)}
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
      teaches: lektion.eintraege.map((e) => e.titel),
      hasPart: lektion.eintraege.map((e) => ({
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
  const anzahl = lektionen.reduce((summe, l) => summe + l.eintraege.length, 0);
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
${l.eintraege.map((e) => `            <li><a href="${adresse(l.id, e.id)}">${sicher(e.titel)}</a></li>`).join('\n')}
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
        <p class="vorspann">${anzahl} Einträge in ${lektionen.length} Lektionen, in der Reihenfolge, in der man sie lernt. Jedes Beispiel kannst du ändern und direkt hier ausführen.</p>
        <div class="aktionen">
          <a class="knopf knopf-start gross" href="${adresse(lektionen[0].id)}">Bei Lektion 1 anfangen</a>
          <a class="knopf" href="konsole/">Freie Konsole öffnen</a>
        </div>
      </header>
      <ol class="karte">
${karte}
      </ol>`,
  );
}

function konsolenSeite(lektionen, bild) {
  const seite = {
    pfad: 'konsole/',
    kurz: 'Konsole',
    titel: 'Python online ausführen: Konsole im Browser – Pyfad',
    beschreibung:
      'Python direkt im Browser ausführen, ohne Installation und Anmeldung: Code schreiben, starten und in der Live-Konsole mit input() und time.sleep() arbeiten.',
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
        <p class="vorspann">Schreib dein eigenes Programm und führe es aus. <code>input()</code> fragt dich live, <code>time.sleep()</code> wartet wirklich. Dein Code bleibt in diesem Browser gespeichert.</p>
      </header>
      <div class="spielplatz">
        ${beispielPlatz('data-konsole', 'Dein Programm', KONSOLE.beispiel)}
      </div>`,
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

function sitemap(seiten) {
  const eintraege = seiten
    .map(
      ({ pfad, bild }) => `  <url>
    <loc>${voll(pfad)}</loc>
    <lastmod>${config.stand}</lastmod>
    <image:image><image:loc>${bild}</image:loc></image:image>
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
    ['404.html', nichtGefunden(lektionen)],
    [
      'sitemap.xml',
      sitemap([
        { pfad: '', bild: bild('start') },
        ...lektionen.map((l) => ({ pfad: adresse(l.id), bild: bild(l.id) })),
        { pfad: 'konsole/', bild: bild('konsole') },
      ]),
    ],
    ['site.webmanifest', manifest()],
  ]);
}

export { MARKE };
