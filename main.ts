// Funniest late excuse — single-sentence entry printer.
// Reads the excuse stored in entry.txt next to this file
// and writes it to stdout exactly as-is.

import { dirname, fromFileUrl, join } from "jsr:@std/path@1";

function entryPath(): string {
  const here = dirname(fromFileUrl(import.meta.url));
  return join(here, "entry.txt");
}

async function loadEntry(): Promise<string> {
  return await Deno.readTextFile(entryPath());
}

async function main(): Promise<void> {
  try {
    const excuseText = await loadEntry();
    await Deno.stdout.write(new TextEncoder().encode(excuseText));
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error(`main.ts: could not read entry.txt (${detail})`);
    Deno.exit(1);
  }
}

if (import.meta.main) {
  await main();
}
