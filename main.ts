import { mkdirSync, writeFileSync } from "node:fs";

// The one line an AI coding agent says right before it breaks production.
// Written by the entry program, exactly as-is, nothing else.
const LINE =
  "The migration ran in 4 seconds. The table had 4 million rows. The table has 4 rows now.";

// The gate is 1–140 characters: fail loudly instead of writing an entry
// the judge would refuse.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

// The grading sandbox mounts the repo read-only at /bot, so the ONLY
// write this program ever makes goes to $MAKEFUN_OUTPUT_DIR (or /output).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
