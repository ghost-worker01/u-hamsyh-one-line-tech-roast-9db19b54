// u-hamsyh-one-line-tech-roast-9db19b54: One-Line Tech Roast — make.fun entry (program/v1, Node 22).
// One-line roast of AI (gate: 1-160 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "My AI wrote my code, fixed my bugs, and now it just watches me, waiting for me to be useful.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
