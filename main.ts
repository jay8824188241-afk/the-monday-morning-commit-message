// The Monday Morning Commit Message — make.fun bounty entry.
//
// Writes one single-sentence git commit message to /output/entry.txt,
// explaining why production broke on Monday morning. Pure Node 22
// standard library, zero dependencies, fully deterministic: the same
// input always produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, commit-message voice. A Friday hotfix that
// took the whole weekend to roll out — and arrived carrying a bug the
// team had already fixed twice. Surprise (the fix is the breakage),
// plausible (slow rollouts really do land on Monday), and quick to read
// in a single glance.
const ENTRY =
  "fix: prod went down Monday at 9:04 because Friday's hotfix took the whole weekend to roll out, and it arrived carrying a bug we had already fixed twice.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
// No trailing newline: the gate counts characters, so the file holds
// exactly the sentence and nothing else.
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
