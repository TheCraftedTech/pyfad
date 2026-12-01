// Jeder Import im Browser-Code muss auch exportiert werden; sonst bleibt die Seite stumm.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const ordner = new URL('../js/', import.meta.url);
const exporte = (datei) => {
  const code = readFileSync(new URL(datei, ordner), 'utf8');
  return new Set([...code.matchAll(/^export\s+(?:async\s+)?(?:const|let|function|class)\s+([\w$]+)/gm)].map((m) => m[1]));
};

test('alle Importe zwischen den Skripten gibt es wirklich', () => {
  for (const datei of readdirSync(ordner).filter((d) => d.endsWith('.js'))) {
    const code = readFileSync(new URL(datei, ordner), 'utf8');
    for (const [, namen, quelle] of code.matchAll(/^import\s*\{([^}]*)\}\s*from\s*'\.\/([^']+)'/gm)) {
      const vorhanden = exporte(quelle);
      for (const name of namen.split(',').map((n) => n.trim()).filter(Boolean)) {
        assert.ok(vorhanden.has(name), `${datei}: »${name}« fehlt in ${quelle}`);
      }
    }
  }
});
