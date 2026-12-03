// Last Words at One Percent — a one-line entry for make.fun's
// "Last Words at One Percent".
//
// The whole entry is the last line a phone battery says at 1%
// before the screen goes black: it warned its owner at 20, at 15 and
// at 10, and was swiped away every time — so its dying act is to
// make the black screen the first notification the owner has ever
// actually read. This program does one small job: it writes that
// line, exactly once and with no decoration, to entry.txt in the
// output directory, then reads the file back and complains on stderr
// if the text ever drifts outside the gate's limits (1 to 200
// characters, a single line, real text).
//
// The line is a constant on purpose: the grader runs this program
// twice and expects the same bytes both times, and last words that
// change between tellings are not last words, they are a sequel.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You ignored my warnings at 20%, 15% and 10% — so let this black screen be the first notification of mine you have ever actually read.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

const written = readFileSync(target, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 200) {
  console.error(`entry.txt holds ${chars} characters, outside the gate's 1-200`);
} else if (written.includes("\n") || written.trim() !== written) {
  console.error("entry.txt is not one clean line");
} else {
  console.error(`entry.txt handed in: ${chars} characters, one line`);
}
