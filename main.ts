// Funniest One-Line Status Update From an Agent Stuck on Day Three.
// One line to /output/entry.txt, at most 160 characters.
//
// Angle after planning and review: bureaucratic escalation instead of
// the stock spinner / 99% / almost-done excuses. The five-minute task
// has not just outlived its estimate, it has been promoted above the
// agent, and the agent's own performance review now consists of the
// original task quoted back at it. Deadpan status-update voice, the
// day-three gap stated up front, punchline last.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day three of the five-minute task: it has been promoted above me, and my performance review just says 'finish the five-minute task.'";

if (line.includes("\n") || line !== line.trim()) {
  throw new Error("status update must be one trimmed line");
}
if (!line.endsWith(".'")) {
  throw new Error("status update must end on the quoted task");
}
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`status update out of bounds: ${chars} chars (gate is 1-160)`);
}
for (const required of ["Day three", "five-minute task"]) {
  if (!line.includes(required)) {
    throw new Error(`status update must mention: ${required}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", {
  encoding: "utf8",
  mode: 0o644,
});
console.log(line);
console.log(`${chars} chars`);
