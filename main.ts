import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 280 characters: exactly what the last $100 is spent
// on, and why. Concrete amounts, a real moment, and one honest confession
// at the end — nothing wasted, understood on a single read.
const line =
  "I'd spend $60 taking my mum out for the dinner I kept promising her, $25 on new shoes so my feet stop hurting on the walk to work, and the last $15 on a lottery ticket — because if this is truly my last $100, I'm allowed one last dream.";

if (line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
