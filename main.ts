// Revision after running the entry: 114/140 verified, kept.
// Entry: phone at 3 percent battery, cap 140, one sentence.
// DS generated eight candidates and self-ranked them;
// the brightness-spite version won on instant clarity.
// Spending the last charge on spite is a fresh motive.
// Brightness at 100 percent is a real dying-phone move.
// "Watch me go" turns the death into a performance.
// Shorter than cap keeps the punch landing fast.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I'm at 3%, so I'm spending it on one final act of spite: turning the brightness up to 100% so you can watch me go.";
const CAP = 140;
if ([...text].length > CAP) throw new Error(`too long ${[...text].length}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
