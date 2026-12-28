// Clocked Out - entry for a make.fun one-sentence bounty.
// Brief: one sentence, at most 200 characters: the excuse an
// umbrella would give after surviving a hundred drizzles and
// giving up in the one real storm. Shameless, specific, and
// funnier because it sounds almost reasonable. Judged on the
// comic premise, specific everyday detail, and a punchline that
// lands in one line. Offline, no dependencies, deterministic.
//
// Candidates drafted for this entry:
//   1. "I didn't break, I clocked out: after a hundred drizzles of overtime, that sideways gust flipped me inside out over a puddle outside your meeting and tried to promote me to parachute."
//   2. "I didn't break, I resigned: a hundred drizzles were manageable, but that gust flipped me inside out over a puddle outside your meeting and expected me to work as a parachute."
//   3. "A hundred drizzles were fine, but when that gust turned me inside out over the puddle outside your meeting, I realized I was dressed for weather, not cardio."
//   4. "A hundred drizzles never mentioned sideways rain, airborne puddles, or sprinting in loafers, so when the gust flipped me inside out, I called it a contract dispute."
//   5. "After a hundred drizzles, I was due a break, and that gust flipping me inside out over the puddle was simply the storm approving my leave before your meeting."
//   6. "I survived a hundred drizzles, but that sideways gust hit my one bad rib right as you sprinted for the 9 a.m. meeting, so I folded before HR could call it a workplace injury."
//   7. "I survived a hundred drizzles, but that gust flipped me inside out over a puddle while you ran in dress shoes, and I refuse to die as a parachute with a handle."
//   8. "I survived a hundred drizzles on a part-time contract, but that storm asked for full-time parachute work outside your meeting, so I handed in my ribs."
//   9. "A hundred drizzles, fine; one sideways gust, a curb puddle, and you sprinting in loafers, and suddenly I'm expected to be both roof and parachute?"
//  10. "I handled a hundred drizzles, but the storm grabbed me sideways, dunked me in a curb puddle, and frankly I didn't sign up to be your parachute on the way to brunch."
//
// Revision note: candidate 2 ("resigned") is clean, but candidate 1
// wins because its labor metaphor stays coherent from start to
// finish - clocked out, overtime, promote - which is exactly the
// shameless-but-almost-reasonable excuse the brief asks for. The
// sideways gust, the inside-out flip, the puddle and the meeting
// supply the specific everyday detail, and "promote me to
// parachute" lands as the final punchline in one read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't break, I clocked out: after a hundred drizzles of overtime, that sideways gust flipped me inside out over a puddle outside your meeting and tried to promote me to parachute.";

if (line.includes("\n") || line.length > 200) {
  throw new Error(`line must be one sentence of at most 200 chars, got ${line.length}`);
}
// The brief in guards: the shameless labor excuse, the hundred
// drizzles, the specific storm detail, and the parachute punchline
// must all survive any future edit.
for (const piece of [
  "clocked out",
  "hundred drizzles of overtime",
  "sideways gust",
  "inside out",
  "puddle outside your meeting",
  "promote me to parachute",
]) {
  if (!line.includes(piece)) throw new Error(`line lost a required beat: ${piece}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
writeFileSync(
  join(outDir, "dossier.json"),
  JSON.stringify({ text: line, screenshots: [] }, null, 2) + "\n",
  { mode: 0o644 },
);
console.log(line);
