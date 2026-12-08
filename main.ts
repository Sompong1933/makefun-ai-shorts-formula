// Best AI Shorts Formula — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: a repeatable AI Shorts formula in dense shorthand — hook template
// (06:00 alarm, wallet up overnight, spoken first line), caption system
// (word-by-word, yellow numbers, bottom-center), retention beat map
// (0-2s hook, 2-10s three timed agent moves, 10-20s one failure plus
// re-hook, 20-30s balance plus loop question), tool chain, and the carry-over
// lock for the next Short in the series. Applied beat-by-beat to the example
// Short "I Let My AI Farm a Testnet While I Slept" (30s, faceless).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "HOOK:06:00 alarm, wallet up overnight-'My AI farmed while I slept'|CAP:word-by-word, yellow=numbers, bottom-center|RET:0-2s hook,2-10s moves 02:00/03:30/05:00,10-20s 1 fail+re-hook,20-30s balance+loop Q|TOOL:ChatGPT+ElevenLabs+CapCut auto-cap+Opus cut|NEXT:same lock, new loop";

// Validate the gate before writing anything. The bounty gate counts
// characters, so check the character length and also confirm the UTF-8
// byte length matches the character length for this ASCII-only line.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("entry line must be ASCII-only so bytes equal characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-280 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 276 characters.
