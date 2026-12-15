// Twin Lanterns — a spot-the-difference game for the make.fun competition
// best-spot-the-difference-game-20261215-0400.
//
// The game itself is plain static files under game/ (index.html plus ES
// modules, hand-drawn SVG scenes, no library and no network request), so it
// plays offline in a desktop browser. This program hands it in: it copies
// game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, using the vendored
// make.fun library in vendor/makefun-game.ts (copied from the kit unchanged).
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it locally with any static server, e.g. `python3 -m http.server -d game`.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps, so a local run refuses exactly what the grader would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("Twin Lanterns: game/, screenshots/ and dossier.json written to " + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error("main.ts: no dossier.json written: " + err.message);
  process.exitCode = 1;
}
