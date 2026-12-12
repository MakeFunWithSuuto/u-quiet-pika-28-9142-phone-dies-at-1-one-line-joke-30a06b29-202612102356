import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole job: write one joke about a phone dying at 1% to /output/entry.txt.
// The text is a constant (no randomness, clock, or network), so every run writes the same bytes.
// Setup: "omw" is cut to "om" by the dying phone. Turn: the friend reads "om" as meditation, i.e. inner peace.
// Tag: a dead phone has found peace too, so the same phrase lands a second time in one short beat.
const ONE_LINE_JOKE =
  'At 1% I texted "omw" and the phone died after "om". My friend now thinks I\'ve found inner peace. So has my phone.';

function assertGateCompliant(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 140) {
    throw new Error(`Gate violation: ${charCount} chars (expected 1..140)`);
  }
  if (text.trim().length === 0) {
    throw new Error("Gate violation: entry cannot be whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Gate violation: entry must be a single line");
  }
}

function writeEntry(): void {
  assertGateCompliant(ONE_LINE_JOKE);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ONE_LINE_JOKE, "utf8");
}

writeEntry();
