import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The fridge light's caught me mid-pose seven times tonight, and you still took the yogurt — the yogurt doesn't even have a crust to lose.";

// Gate: the entry must be 1-140 characters.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-140`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // Output directory may already exist or be read-only; writing still works.
}

try {
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
} catch {
  // Fallback: write next to the working directory if /output is unavailable.
  writeFileSync("./entry.txt", LINE, "utf8");
}
