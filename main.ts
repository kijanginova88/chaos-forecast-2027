// chaos-forecast-2027 — make.fun bounty
// "The 2027 Chaos Forecast" (u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
// Entry: one line, max 140 chars (this line: 113 chars). Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "By March 2027 eggs cost $14 a dozen, and a dad in the checkout line says, \"We're having cereal for dinner again.\"";

const MAX_LEN = 140;
if (LINE.length > MAX_LEN) {
  console.error(`entry too long: ${LINE.length} chars (max ${MAX_LEN})`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
