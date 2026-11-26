import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "out";
mkdirSync(outDir, { recursive: true });

const text = "The mud by the back door arrived at 6:47 p.m. My shift ended at 6:30.";

// Gate: entry must be 1-120 characters of non-whitespace text.
if (text.length < 1 || text.length > 120 || text.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${text.length}`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
