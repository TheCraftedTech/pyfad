// Startet einen Webserver für den Projektordner und steuert Edge oder Chrome ohne Fenster.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const wurzel = fileURLToPath(new URL('..', import.meta.url));
const TYPEN = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.py': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};
const BROWSER = [
  process.env.BROWSER_PFAD,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];

export const warten = (ms) => new Promise((fertig) => setTimeout(fertig, ms));

export async function serverStarten() {
  const server = createServer((anfrage, antwort) => {
    let pfad = normalize(join(wurzel, decodeURIComponent(new URL(anfrage.url, 'http://x').pathname)));
    if (pfad.endsWith(sep)) pfad += 'index.html';
    try {
      if (!pfad.startsWith(wurzel)) throw new Error('außerhalb');
      const inhalt = readFileSync(pfad);
      antwort.writeHead(200, { 'content-type': TYPEN[extname(pfad)] ?? 'application/octet-stream' }).end(inhalt);
    } catch {
      antwort.writeHead(404).end('404');
    }
  });
  await new Promise((fertig) => server.listen(0, '127.0.0.1', fertig));
  return { adresse: `http://127.0.0.1:${server.address().port}/`, beenden: () => server.close() };
}

export async function browserStarten() {
  const programm = BROWSER.find((pfad) => pfad && existsSync(pfad));
  if (!programm) throw new Error('Kein Edge oder Chrome gefunden. Pfad in der Variable BROWSER_PFAD angeben.');
  const profil = mkdtempSync(join(tmpdir(), 'pyfad-'));
  const prozess = spawn(programm, [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${profil}`,
    '--no-first-run',
    '--hide-scrollbars',
    'about:blank',
  ]);

  const port = await new Promise((fertig, fehler) => {
    let text = '';
    const uhr = setTimeout(() => fehler(new Error('Browser startet nicht.')), 20_000);
    prozess.stderr.on('data', (teil) => {
      const fund = (text += teil).match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)/);
      if (!fund) return;
      clearTimeout(uhr);
      fertig(fund[1]);
    });
  });
  const seiten = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const socket = new WebSocket(seiten.find((s) => s.type === 'page').webSocketDebuggerUrl);
  await new Promise((fertig) => (socket.onopen = fertig));

  let nummer = 0;
  const offen = new Map();
  const ereignisse = [];
  socket.onmessage = ({ data }) => {
    const nachricht = JSON.parse(data);
    if (nachricht.id) offen.get(nachricht.id)?.(nachricht);
    else ereignisse.forEach((funktion) => funktion(nachricht));
  };

  const senden = (method, params = {}) =>
    new Promise((fertig, fehler) => {
      offen.set(++nummer, (n) => (n.error ? fehler(new Error(`${method}: ${n.error.message}`)) : fertig(n.result)));
      socket.send(JSON.stringify({ id: nummer, method, params }));
    });

  const js = async (expression) => {
    const { result, exceptionDetails } = await senden('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description);
    return result.value;
  };

  return {
    senden,
    js,
    beiEreignis: (funktion) => ereignisse.push(funktion),
    async bisWahr(ausdruck, ms = 60_000) {
      const start = Date.now();
      while (Date.now() - start < ms) {
        if (await js(ausdruck).catch(() => false)) return Date.now() - start;
        await warten(100);
      }
      throw new Error(`Zeitüberschreitung: ${ausdruck}`);
    },
    groesse: (width, height, deviceScaleFactor = 1, mobile = false) =>
      senden('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile }),
    schema: (value) =>
      senden('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value }] }),
    async bild(format = 'png') {
      const { data } = await senden('Page.captureScreenshot', {
        format,
        ...(format === 'png' ? {} : { quality: 88 }),
      });
      return Buffer.from(data, 'base64');
    },
    async beenden() {
      await senden('Browser.close').catch(() => {});
      await new Promise((fertig) => (prozess.exitCode === null ? prozess.once('exit', fertig) : fertig()));
      // Windows gibt das Profil manchmal erst kurz nach dem Ende frei.
      try {
        rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
      } catch {}
    },
  };
}
