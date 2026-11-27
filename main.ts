// Deal Detective — the hand-in program (Node 22, standard library only).
//
// What it does: gathers the entry — the static site under app/ and the
// screenshots/ renders — into the output directory the grader reads, then
// writes dossier.json through the vendored make.fun library. The scorer
// requires dossier.json to be exactly what that library writes, so the
// program never edits the dossier by hand.
//
// Run it outside the grader's container with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps from the kit's reference/gate.json: text_max_bytes is the only one
// that shapes the dossier's byte counts; the rest refuse an entry the
// scorer would refuse anyway (too many or too large screenshots, too many
// app files, or an app folder over the byte cap).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
