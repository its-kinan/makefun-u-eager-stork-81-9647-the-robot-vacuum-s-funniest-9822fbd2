// The Robot Vacuum's Funniest Excuse — program/v1 entry.
// Writes one line: the excuse a robot vacuum gives for missing a spot.
// Deterministic: no network, no clock, no randomness. Same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised down in-session: 165 chars broke the 120-char gate, so the
// excuse was cut to its punchline — the map, the wall, the surrender.
// Final line (verified <= 120 chars by the run below).
const LINE =
  "My map says that corner doesn't exist, and after bumping into the same wall three times, I believe the map.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
