import { mkdirSync, writeFileSync } from "node:fs";

// The One-Line Laugh-Off — one funny line, written deterministically.
const LINE =
  "I told my plants to grow three times this week, and the cactus filed a restraining order.";

// Gate guard: 1-200 UTF-8 bytes, no newline/CR, not blank, exactly one sentence.
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes < 1 || bytes > 200) {
  throw new Error(`LINE must be 1-200 bytes, got ${bytes}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must not contain a newline");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be blank");
}
const body = LINE.replace(/[.!?]$/, "");
if (/[.!?]/.test(body)) {
  throw new Error("LINE must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
