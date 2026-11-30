// Erzeugt alle Seiten aus lektionen/. Aufruf: npm run build
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import rohdaten from '../lektionen/index.js';
import { aufbereiten } from '../js/inhalte.js';
import { alleDateien, MARKE } from './vorlage.mjs';

const wurzel = fileURLToPath(new URL('..', import.meta.url));

export function erzeugen() {
  const { lektionen, fehler } = aufbereiten(rohdaten);
  if (fehler.length) throw new Error(`Fehler in den Lektionen:\n- ${fehler.join('\n- ')}`);
  return alleDateien(lektionen, (name) => existsSync(join(wurzel, 'assets', 'social', `${name}.png`)));
}

/** Entfernt erzeugte Seiten von Lektionen, die es nicht mehr gibt. */
function aufraeumen(dateien) {
  const ordner = join(wurzel, 'python');
  if (!existsSync(ordner)) return;
  for (const name of readdirSync(ordner)) {
    const datei = join(ordner, name, 'index.html');
    if (dateien.has(`python/${name}/index.html`) || !existsSync(datei)) continue;
    if (!readFileSync(datei, 'utf8').includes(MARKE)) continue;
    rmSync(datei);
    if (!readdirSync(dirname(datei)).length) rmSync(dirname(datei), { recursive: true });
    console.log(`entfernt: python/${name}/`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dateien = erzeugen();
  aufraeumen(dateien);
  for (const [pfad, inhalt] of dateien) {
    const ziel = join(wurzel, pfad);
    mkdirSync(dirname(ziel), { recursive: true });
    writeFileSync(ziel, inhalt);
  }
  console.log(`${dateien.size} Dateien erzeugt.`);
}
