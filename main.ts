// Prints the one-sentence late excuse stored beside this file.
//
// The excuse text lives in entry.txt, in the same directory as this
// program. Running this file emits that text to stdout untouched —
// no banner, no decoration, nothing extra. Any failure to read the
// file is reported on stderr and the process exits with code 1.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the directory that contains this script, wherever the
// caller happens to be standing when they invoke it. Anchoring the
// lookup to import.meta.url keeps entry.txt findable regardless of
// the working directory the process was started from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryFile = join(scriptDir, "entry.txt");

let excuse: string;
try {
  excuse = readFileSync(entryFile, "utf8");
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`main.ts: failed to read entry.txt — ${reason}`);
  process.exit(1);
}

process.stdout.write(excuse);
