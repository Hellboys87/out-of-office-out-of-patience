// Out-of-Office, Out-of-Patience — one-line bounty entry.
//
// This program copies the entry text from entry.txt (kept next to this
// file) verbatim into $MAKEFUN_OUTPUT_DIR/entry.txt. The entry is a single
// out-of-office reply, so before writing we validate that the text is
// non-empty, exactly one line, and no longer than 160 characters — the
// one-line gate rejects anything else. No network, no reads outside the
// repo directory; stdlib only.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_LENGTH = 160;

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "entry.txt"), "utf8");

// Validate the one-line gate before writing anything.
const line = text.endsWith("\n") ? text.slice(0, -1) : text;
if (line.length === 0) {
  throw new Error("entry.txt is empty: the one-line entry must contain text");
}
if (line.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}
if (line.length > MAX_LENGTH) {
  throw new Error(
    `entry.txt is ${line.length} characters, over the 160-character limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
