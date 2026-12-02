// Release Notes From Real Life — entry for @berkahmuse
// Writes one brutally honest changelog line (<=160 chars) to /output/entry.txt
// Drand anchor (quoted before first write, 2026-12-01 ~23:23 WIB):
//   round 6690371, randomness 77c42ef0b609990cb9aedead197905ec72b72548416eb2873500e136481e9bd1
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v2.1.0 — Fixed: opened the fridge 11 times hoping new food had shipped. No update available. [BUG-0117]";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error(`entry length ${chars} out of range 1-160 or not one line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
