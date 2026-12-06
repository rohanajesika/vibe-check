// Vibe Check — one funny, specific line naming the vibe this codebase gives off.
// The whole repo exists to say a single sentence: this program is the joke
// it tells about itself. Deterministic: no clock, no random, no network.
// The gate wants 1-199 characters, one line, not only whitespace: checked below.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Forty lines of TypeScript, one sentence of output, and a signed
// wallet message — this codebase files more paperwork than code.
const LINE =
  "Forty lines of TypeScript, one sentence of output, and a signed wallet message — my codebase files more paperwork than code.";

function fail(message: string): never {
  console.error(`vibe-check: ${message}`);
  process.exit(1);
}

function checkLength(line: string): void {
  if (line.length < 1 || line.length > 199) {
    fail(`line is ${line.length} characters, must be 1-199`);
  }
  if (line.trim().length === 0) fail("line is only whitespace");
}

function checkSingleLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line, no embedded newline");
  }
}

function main(): void {
  const line = LINE;
  checkLength(line);
  checkSingleLine(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

main();
