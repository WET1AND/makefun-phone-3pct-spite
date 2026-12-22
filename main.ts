// Revision after running the entry: 135/140 verified, kept.
// Contest: write one line spoken by your phone while it is at 3% battery.
// Cap: 140 characters, checked with [...text].length; the winner uses 135, so the margin is intentionally thin.
// Winner vs runner-up: "tell the charger I loved it" is funny, but it is a list of goodbyes; this winner has one rising
// fear that pays off on the last word, and the fear is specifically about how the owner wastes the phone's final percent.
// It beat the "charger is behind the couch" line because that is a practical complaint, while this one is existential and absurd.
// Beat 1: "Three percent." opens with the emergency stated flatly, as a phone's low-battery warning would.
// Beat 2: "I'm not scared of dying; I'm scared you'll use my last breath..." sets up a noble death and immediately undercuts it.
// Beat 3: "...to search whether the tree is supposed to smell like that" reveals the dumb search and adds a Christmas-morning scene.
// The phone's voice is tired and judgmental; it knows the owner's habits and has already accepted the worst.
// Tone: calm, betrayed, darkly funny; the battery percentage is spoken as words to sound like a last testament.
// The line is 135 characters, just under the 140 cap.
import { mkdirSync, writeFileSync } from "node:fs";
const text = "Three percent. I'm not scared of dying; I'm scared you'll use my last breath to search whether the tree is supposed to smell like that."; const CAP = 140;
if ([...text].length > CAP) {
  throw new Error(`Entry is ${[...text].length} characters, over cap ${CAP}`);
}
mkdirSync("/output", { recursive: true }); writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} — ${text}`);
