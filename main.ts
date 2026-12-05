import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I read your three paragraphs locked in the bathroom at my cousin's wedding, my aunt knocked twice, I panicked, and 'k' was the only word that escaped before I had to open the door.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// The gate requires 1 to 280 characters, so fail loudly instead of
// writing an over-long or empty text that could never be judged.
if (EXCUSE.length < 1 || EXCUSE.length > 280) {
  throw new Error(`Excuse must be 1 to 280 characters, got ${EXCUSE.length}`);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
} catch {
  // Local runs without a writable /output still produce the same file.
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), EXCUSE, "utf8");
}
