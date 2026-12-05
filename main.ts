// A Poem for the Last Message You Never Sent
// make.fun bounty: u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
//
// The program writes ONE original poem, in English, to /output/entry.txt.
// No network, no extra files. Deterministic: the same poem every run.
//
// The poem's angle: the unsent message does not die in drafts — the phone's
// keyboard learns it, and autocomplete keeps offering it back in grocery
// lists and work emails, so the words haunt the writer. The feeling is
// carried by that image (a debt, a weed, a porch light left on), never
// explained outright.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `My phone learned the sentence I never sent.
Now it finishes it for me everywhere —
in grocery lists, in work emails, in texts
to people who never knew your name.
I type 'I' and it offers 'miss you' like a debt.

I delete it every time. It comes back
patient as a weed, as a song stuck
behind the teeth. The words have memorized
the shape of my thumbs. They know the way.

Your number changed in the spring.
The phone doesn't know. It keeps the door
unlocked, the cursor blinking like a porch light
left on for someone who moved away.

So the message lives here now, unsent,
a small light I carry in my pocket —
not a letter, not a ghost, just the one
honest thing I never sent, still sending itself.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space.
const chars = [...POEM].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`poem must be 1-1000 characters, got ${chars}`);
}
if (POEM.trim().length === 0) {
  throw new Error("poem must not be only white space");
}

const outDir = join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");

// Best effort: also place it at the absolute path the rules name,
// if that location is writable in this environment.
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", POEM, "utf8");
} catch {
  // The relative output/entry.txt above is the graded artifact.
}

console.log(`wrote entry.txt (${chars} chars)`);
