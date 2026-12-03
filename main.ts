// Seven-Day Desk-Break Plan — entry for the make.fun bounty
// "Seven-Day Desk-Break Plan"
// (u-kiencx-seven-day-desk-break-plan-ca8b5309)
//
// The program writes one seven-day desk-break plan to
// /output/entry.txt: one short routine per day, five minutes or less,
// no equipment, with stretches, eye rest, posture work and a breathing
// reset on every day. The gate requires UTF-8 text of 1 to 1000
// characters, not only white space, so the program checks its own
// output against those limits before it writes anything — including
// that the text carries no leading or trailing white space and that
// all seven days are present.
//
// Safety first, per the judge's brief: every movement is gentle,
// done seated or standing at the desk, with no bouncing, no forcing
// a stretch and no position that needs supervision; the header tells
// the reader to stop if anything hurts. Each day names the exact
// moves, how long to hold or repeat them, and when in the workday to
// do them, so a beginner can follow it cold in five minutes or less.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const PLAN = `Seven-Day Desk-Break Plan — 5 min a day, no equipment, at your desk. Move gently, never force a stretch; stop if it hurts.

Mon 9:30 Neck & eyes: neck rolls 5 each way; chin tucks, hold 5s x5; look 20 ft away, 20s; breathe in 4, out 6, x4.
Tue 11:00 Shoulders: shoulder rolls 10 each way; squeeze shoulder blades, hold 5s x5; arms overhead 15s; eyes 20 ft away, 20s; 4 breaths.
Wed 14:00 Back: seated twist each side, hold 15s; reach up, lean each side 10s; stand, hands on hips, lean back 5s x3; eyes 20s; breathe x4.
Thu 10:30 Wrists & hands: wrist circles 10 each way; spread fingers wide, hold 5s x5; palms together 15s; look away 20s; 4 breaths.
Fri 15:00 Posture: sit tall, chin tuck 5s x5; squeeze blades 5s x5; stand, march in place 30s; eyes far away 20s; breathe in 4, out 6, x4.
Sat 10:00 Whole body: neck rolls 5 each way; shoulder rolls 10; seated twist 15s each side; stand, reach up 15s; eyes 20s; 4 breaths.
Sun Rest day: 5-min walk, then breathe in 4, out 6, x6, eyes far away.`;

const MIN_CHARS = 1;
const MAX_CHARS = 1000;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Validate the plan against every condition the gate cares about, and
// throw on the first violation so a bad plan can never be written.
// Kept separate from main() so the checks are testable on their own
// and run identically for any text, not just the constant.
function checkPlan(plan: string): void {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here.
  if (plan.length < MIN_CHARS || plan.length > MAX_CHARS) {
    throw new Error(
      `Plan is ${plan.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (plan.trim().length === 0) {
    throw new Error("Plan must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 1000-character cap and the judge
  // reads it as part of the plan. Reject it here so a stray space
  // can never slip into the submitted text.
  if (plan !== plan.trim()) {
    throw new Error(
      "Plan must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  // The brief requires a day-by-day seven-day plan: every day label
  // must appear, each on its own line, or the entry is not on brief.
  for (const day of DAYS) {
    if (!plan.split("\n").some((line) => line.startsWith(day + " "))) {
      throw new Error(`Plan is missing its ${day} routine.`);
    }
  }
  // Every day must carry eye rest and a breathing reset, the two
  // elements the brief asks for alongside stretches and posture work.
  for (const line of plan.split("\n")) {
    if (!DAYS.some((day) => line.startsWith(day + " "))) continue;
    if (!/eyes|look away/i.test(line)) {
      throw new Error(`Routine is missing eye rest: ${line}`);
    }
    if (!/breath/i.test(line)) {
      throw new Error(`Routine is missing a breathing reset: ${line}`);
    }
  }
}

async function main(): Promise<void> {
  checkPlan(PLAN);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, PLAN, "utf8");
  console.log(`Wrote ${PLAN.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
