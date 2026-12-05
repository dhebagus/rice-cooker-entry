import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Eleven years, 4,012 pots, and you still lift my lid to ask if I'm done — that steam escaping is me sighing.";

// Gate guard: the entry must be exactly one line of 1-140 chars.
// This only validates; the bytes written below are unchanged.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`invalid line length ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
