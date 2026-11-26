import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Validate the entry line against the competition gate before writing it:
// /output/entry.txt must be UTF-8 text of 1 to 140 characters, a single line,
// and not only white space. Fail loudly here so a bad line never ships.
function validateEntry(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry.txt must not be empty or only white space");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error("entry.txt must be 1 to 140 characters, got " + text.length);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return text;
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = validateEntry(readFileSync(join(scriptDir, "entry.txt"), "utf8"));

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
