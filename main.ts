// One-Star Review, Written by the Cat
// Writes the cat's one-star review of its owner's work-from-home setup
// to /output/entry.txt (1-130 chars, ~20 words).
import { writeFileSync, chmodSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REVIEW =
  "One star. He bought a fancy chair and I sleep in the box. He types over me on every call. I run this office, unpaid.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.length > 0
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, REVIEW, "utf8");
chmodSync(outPath, 0o644);

// Read-back gate: the entry must be 1-130 chars, a single line, not blank.
const back = readFileSync(outPath, "utf8");
if (back.length < 1 || back.length > 130) {
  throw new Error(`entry length ${back.length} outside 1-130 chars`);
}
if (back.trim().length === 0 || back.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
