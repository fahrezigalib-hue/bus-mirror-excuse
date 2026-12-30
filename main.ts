// Exactly one sentence: the bus's own excuse for driving past the stop.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I swear I saw you in my mirror, half-hidden behind the noodle cart, and I've been burned before stopping for what turned out to be a waving plastic bag.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
