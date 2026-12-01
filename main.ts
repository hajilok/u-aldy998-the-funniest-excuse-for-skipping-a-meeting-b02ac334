// SPDX-License-Identifier: MIT
// The Funniest Excuse for Skipping a Meeting — defense round (round 3).
// The entry writes one line: the funniest excuse for skipping a meeting.
//
// Gen-4 tournament champion: "I have to miss it — my cat is presenting her
// Q3 review, I am the only attendee, and I am failing." Three escalating
// beats in one line — the cat runs the review, the narrator is the whole
// audience, and the narrator is failing it — against the Gen-3 oven line's
// single escalation. Mean game score 0.90 vs the live entry (margin 4 in
// both slot orders). 97 characters, inside the 1-140 gate. The em dash
// opens the excuse; the commas stack the three beats.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have to miss it — my cat is presenting her Q3 review, I am the only attendee, and I am failing.";

// The gate refuses anything outside 1-140 characters, anything that is only
// whitespace, or anything spanning more than one line — fail loudly here
// instead of shipping a dead entry.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  !/\S/.test(LINE) ||
  LINE.includes("\n")
) {
  throw new Error(
    `entry line fails the 1-140 char single-line gate: ${JSON.stringify(LINE)}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
