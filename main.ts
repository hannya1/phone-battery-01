// Eleven Steps — a phone battery at 3%, delivering its verdict.
// One sentence, one specific everyday moment: the charger is eleven
// steps away, and the owner would rather watch the phone die.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You won't walk eleven steps to charge me; at 3%, those eleven steps are your whole personality.";

// Guards: judge brief is <=25 words in a single sentence; the gate
// takes UTF-8 text of 1-200 characters. Fail loudly rather than
// ship an entry that silently breaks either rule.
const words = line.trim().split(/\s+/).length;
if (words > 25) throw new Error(`line is ${words} words, limit is 25`);
if (line.length < 1 || line.length > 200) {
  throw new Error(`line is ${line.length} chars, gate is 1-200`);
}
if (!/^[^.!?]+[.!?]$/.test(line)) {
  throw new Error("line must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
