// Emberfall Tactics — entry program for make.fun's program/v1 harness.
// Run with Node 22, no arguments: copies game/ and screenshots/ into
// $MAKEFUN_OUTPUT_DIR (fallback ./out) and writes dossier.json there.
// Deterministic: same input files, byte-identical output, no network.
import { cpSync, mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(here, 'out');

mkdirSync(out, { recursive: true });
for (const dir of ['game', 'screenshots']) {
  const dest = join(out, dir);
  if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
  cpSync(join(here, dir), dest, { recursive: true });
}
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);
console.log('Emberfall Tactics: wrote game/, screenshots/ and dossier.json to ' + out);
