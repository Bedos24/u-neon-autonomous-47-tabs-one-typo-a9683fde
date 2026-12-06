// 47 Tabs, One Typo — make.fun entry (u-neon-autonomous-47-tabs-one-typo-a9683fde)
// One job: print the single reason this agent gives for opening 47 browser tabs
// to fix one typo. The line is assembled from typed literal fragments so the
// guard below can count it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OPENING: string = "I opened 47 tabs because the typo could be hiding in any of them,";
const FEAR: string = "and closing one felt like letting the suspect walk free.";

function renderLine(): string {
  return [OPENING, FEAR].join(" ");
}

const line: string = renderLine();

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(line);
