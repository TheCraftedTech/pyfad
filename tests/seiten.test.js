// Prüft die erzeugten Seiten: aktuell, vollständig für Suchmaschinen und ohne tote Links.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { erzeugen } from '../tools/build.mjs';
import config from '../tools/site.config.mjs';

const wurzel = new URL('..', import.meta.url);
const dateien = erzeugen();
const seiten = [...dateien].filter(([pfad]) => pfad.endsWith('index.html'));
const lesen = (pfad) => readFileSync(new URL(pfad, wurzel), 'utf8').replace(/\r\n/g, '\n');
const eins = (html, muster) => html.match(muster)?.[1];

test('die gespeicherten Seiten sind aktuell (sonst: npm run build)', () => {
  for (const [pfad, inhalt] of dateien) assert.equal(lesen(pfad), inhalt, `${pfad} ist veraltet`);
});

test('jede Seite hat eigenen Titel, eigene Beschreibung und passende Adresse', () => {
  const titel = new Set();
  const beschreibungen = new Set();
  for (const [pfad, html] of seiten) {
    const adresse = config.adresse + pfad.replace(/index\.html$/, '');
    const t = eins(html, /<title>(.*?)<\/title>/);
    const b = eins(html, /<meta name="description" content="(.*?)">/);
    assert.ok(t && t.length <= 65, `${pfad}: Titel fehlt oder ist zu lang (${t?.length})`);
    assert.ok(b && b.length >= 80 && b.length <= 200, `${pfad}: Beschreibung hat ${b?.length} Zeichen`);
    assert.equal(eins(html, /<link rel="canonical" href="(.*?)">/), adresse);
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `${pfad}: genau eine Hauptüberschrift`);
    titel.add(t);
    beschreibungen.add(b);

    const daten = JSON.parse(eins(html, /<script type="application\/ld\+json">\n([\s\S]*?)\n\s*<\/script>/));
    assert.ok(daten['@graph'].some((knoten) => knoten.url === adresse));

    const bild = eins(html, /<meta property="og:image" content="(.*?)">/);
    assert.ok(existsSync(new URL(bild.replace(config.adresse, ''), wurzel)), `${pfad}: Vorschaubild fehlt`);
  }
  assert.equal(titel.size, seiten.length);
  assert.equal(beschreibungen.size, seiten.length);
});

test('die Sitemap nennt alle Seiten', () => {
  const sitemap = dateien.get('sitemap.xml');
  for (const [pfad] of seiten) {
    assert.ok(sitemap.includes(`<loc>${config.adresse}${pfad.replace(/index\.html$/, '')}</loc>`), pfad);
  }
});

test('keine internen Links ins Leere', () => {
  const basisPfad = new URL(config.adresse).pathname;
  for (const [pfad, html] of dateien) {
    if (!pfad.endsWith('.html')) continue;
    const basis = new URL(pfad, 'http://seite/');
    for (const [, verweis] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
      if (/^(https?:|data:)/.test(verweis)) continue;
      const ziel = new URL(verweis.startsWith(basisPfad) ? verweis.slice(basisPfad.length - 1) : verweis, basis);
      let datei = ziel.pathname.slice(1);
      if (datei === '' || datei.endsWith('/')) datei += 'index.html';
      assert.ok(existsSync(fileURLToPath(new URL(datei, wurzel))), `${pfad}: ${verweis}`);
      if (ziel.hash && ziel.hash !== '#') {
        const inhalt = dateien.get(datei);
        assert.ok(inhalt?.includes(`id="${ziel.hash.slice(1)}"`), `${pfad}: Sprungziel ${verweis}`);
      }
    }
  }
});

test('Beispielcode steht auch ohne JavaScript in der Seite', () => {
  const html = dateien.get('python/schleifen/index.html');
  assert.ok(html.includes('countdown'));
  assert.ok(html.includes('<span class="t-schluessel">while</span>'));
});

test('jede Seite setzt das Design vor dem Zeichnen und hat den Umschalter', () => {
  for (const [pfad, html] of dateien) {
    if (!pfad.endsWith('.html')) continue;
    assert.ok(html.indexOf('data-thema') < html.indexOf('rel="stylesheet"'), pfad);
    assert.ok(html.includes('class="thema-knopf"'), pfad);
  }
});

test('Bilder haben Beschreibung und Größe', () => {
  const bilder = [...dateien.values()].flatMap((html) => html.match(/<img class="bild"[^>]*>/g) ?? []);
  assert.ok(bilder.length);
  for (const bild of bilder) {
    assert.match(bild, /alt="[^"]{20,}"/);
    assert.match(bild, /width="[0-9]+" height="[0-9]+"/);
  }
});

test('auf der Konsolen-Seite ist jede Kennung eindeutig', () => {
  const ids = [...dateien.get('konsole/moeglichkeiten/index.html').matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
});
