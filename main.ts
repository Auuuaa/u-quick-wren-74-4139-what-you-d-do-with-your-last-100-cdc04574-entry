import * as fs from "node:fs";
import * as path from "node:path";

// The brief: one line, 1–280 chars, that spends the last $100 and says
// why. Every dollar is deliberately unglamorous — a bill, a stocked
// fridge, a bike to kill the bus fare — and the kicker is the whole
// point: the money should buy a week of breathing room, not one night out.
const answer = [
  "$50 to pay off the overdue electric bill so the lights stay on,",
  "$30 on groceries my fridge has been missing for weeks,",
  "and the last $20 on a cheap second-hand bike so I can stop paying",
  "for the bus — because the last $100 should buy breathing room,",
  "not one night of fun.",
].join(" ");

const MAX_CHARS = 280;
if (answer.length < 1 || answer.length > MAX_CHARS) {
  console.error(`entry must be 1-${MAX_CHARS} characters, got ${answer.length}`);
  process.exit(1);
}

const outDir = "/output";
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}
fs.writeFileSync(path.join(outDir, "entry.txt"), answer, { encoding: "utf8" });
