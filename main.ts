import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "She typed for a minute, then the dots died — so I ate both spring rolls I'd saved in case her reply was 'come over'.";
const limit: number = 140;

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry.length > limit) {
  throw new Error(`Entry is ${entry.length} characters, over the ${limit} limit`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "./output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");
if (readFileSync(outPath, "utf8").trimEnd() !== entry) {
  throw new Error("Read-back check failed: entry.txt does not match the entry");
}

console.log(JSON.stringify({ entry, characters: entry.length }));
