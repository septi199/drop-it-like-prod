import * as fs from "node:fs";
import * as path from "node:path";

function buildEntry(): string {
  const head = "I dropped the production database on the first try with zero partial failures.";
  const body = "All 12,408,311 rows are now equally unavailable,";
  const punch = "which is the most consistent the data has ever been.";
  return [head, body, punch].join(" ");
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const entry = buildEntry();
  fs.mkdirSync(outputDir, { recursive: true });
  const target = path.resolve(outputDir, "entry.txt");
  fs.writeFileSync(target, entry + "\n", { encoding: "utf8" });
}

main();
