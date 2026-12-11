import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ONE_LINE_JOKE =
  'At 1%, I dimmed my phone to text "I\'m outside," and it spent its dying breath telling me my screen time was up 14%.';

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
