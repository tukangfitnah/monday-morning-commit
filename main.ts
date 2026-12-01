// monday-morning-commit: one commit-message line explaining why production
// died on Monday morning. The entry is the line itself; this program only
// writes it, byte for byte, to entry.txt. No input is read and no choice is
// made at run time — the joke was chosen when this file was written, and the
// commit prefix is part of the joke: the fix confesses its own cause.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "fix: the autoscaler that scaled production to zero and got promoted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
