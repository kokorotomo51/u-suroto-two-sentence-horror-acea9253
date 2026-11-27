import { mkdirSync, writeFileSync } from "node:fs";

// Each beat of the story, in reading order: the ritual, then the reveal
// that reframes every envelope that came before it.
const BEATS: readonly string[] = [
  "Every year on my birthday, an envelope with no return address arrives, containing a photograph of me blowing out candles I have not blown out yet.",
  "This year's photograph shows an empty chair.",
];

function assemble(beats: readonly string[]): string {
  return beats.join(" ");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", assemble(BEATS), "utf8");
