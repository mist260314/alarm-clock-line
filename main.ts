// One Line You Say to Your Alarm Clock — make.fun entry,
// written to entry.txt.
//
// This is the other side of the bedside negotiation: not the clock
// defending itself, but the human at midnight making promises the
// morning version will never honour. The line treats 7:00 a.m. me
// as a stranger who cannot be trusted with the snooze button, and
// offers the clock a bribe — gentler settings on Sunday nights —
// in exchange for mercy. Everyone has had this exact conversation
// with a glowing rectangle; the joke is saying it out loud.
//
// The line is checked before it is written: one sentence, one
// line, within the character cap, spoken directly to the clock,
// and naming both the wake-up time and the bribe.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "Listen" opens mid-argument, as if the clock has already objected.
// The stranger framing splits the speaker into the optimistic
// midnight self and the feral morning self, and the fire-drill
// comparison admits the Sunday-night alarm was set in a panic.
const LINE =
  "Listen, 7:00 in the morning me is a stranger — wake him " +
  "gently, and I'll stop setting you like a fire drill every " +
  "Sunday night.";

const MAX_CHARS = 200;

// One named check per requirement, so failures explain themselves.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.startsWith("Listen"),
    why: "spoken to the clock, mid-negotiation",
  },
  {
    ok: (t) => /\d{1,2}:\d{2} in the morning/.test(t),
    why: "the wake-up time must be named",
  },
  {
    ok: (t) => t.toLowerCase().includes("stranger"),
    why: "morning me is not to be trusted",
  },
  {
    ok: (t) => t.toLowerCase().includes("wake him gently"),
    why: "the request itself",
  },
  {
    ok: (t) => t.toLowerCase().includes("sunday night"),
    why: "the bribe needs its specific night",
  },
  {
    ok: (t) => t.toLowerCase().includes("fire drill"),
    why: "the panic-set alarm needs its comparison",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`alarm-clock-line entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`alarm-clock-line: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
