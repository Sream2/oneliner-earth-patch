/**
 * Entry for "Planet Earth v2.0 Patch Notes".
 * Emits the patch note into entry.txt for the judge.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const patchNote = [
  "Known issue: sleep no longer restores full HP.",
  "Workaround: coffee.",
  "Fix deferred to v2.1.",
].join(" ");

// Gate guard: one patch note, changelog voice, inside the budget.
// If a future edit adds a second issue, it belongs in v2.1's notes.
function assertPatchNoteLength(text: string, maxChars: number): void {
  if (text.trim().length === 0) {
    throw new Error("patch note must not be blank");
  }
  if (text.length > maxChars) {
    throw new Error(`patch note is ${text.length} chars, gate allows ${maxChars}`);
  }
}
assertPatchNoteLength(patchNote, 180);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${patchNote}\n`, "utf8");
process.stdout.write(`entry.txt written (${patchNote.length} characters)\n`);
