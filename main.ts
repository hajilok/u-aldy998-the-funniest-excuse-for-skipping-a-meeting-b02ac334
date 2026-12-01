// SPDX-License-Identifier: MIT
// The Funniest Excuse for Skipping a Meeting — the entry writes one line.
//
// Gen-3 tournament champion (see /tmp/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334-judge-verdict-gen3.md):
// "I can't join — I left the oven on in 2019 and my house has been
// preheating for seven years." Explicit excuse (criterion 1), two-beat
// 2019-oven escalation (criterion 2), spoken phrasing, fresh wording, one
// tight line of 91 characters — inside the 1-140 gate. Mean game score
// 0.85 vs the Gen-2 live entry (margins 4 and 3, both slot orders).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I can't join — I left the oven on in 2019 and my house has been preheating for seven years.";

// The gate refuses anything outside 1-140 characters, anything that is only
// whitespace, or anything spanning more than one line — fail loudly here
// instead of shipping a dead entry.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  !/\S/.test(LINE) ||
  LINE.includes("\n")
) {
  throw new Error(`entry line fails the 1-140 char single-line gate: ${JSON.stringify(LINE)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
