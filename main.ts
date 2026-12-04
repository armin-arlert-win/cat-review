// One-Star Review, Written by the Cat — make.fun entry.
// Writes a single one-star review, in the voice of a house cat, of its
// owner's work-from-home setup, to /output/entry.txt.
//
// The review (121 characters, 22 words — inside the 1–130 character gate):
//   "One star. Dress code: business casual. He wears one hoodie all week.
//    I am naked and still the most professional one here."
//
// The joke: the cat takes the office dress code literally and turns it back
// on the owner — the human in one hoodie all week is the sloppy one, while
// the naked cat is somehow the most professional presence in the room.
// Sharp opening ("One star."), concrete home-office detail (the hoodie,
// the dress code), and a closing line that lands the punchline.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. Dress code: business casual. He wears one hoodie all week. " +
  "I am naked and still the most professional one here.";

mkdirSync("/output", { recursive: true });
// The gate refuses anything outside 1–130 characters: fail loudly here
// instead of writing an entry the scorer would reject.
if ([...REVIEW].length < 1 || [...REVIEW].length > 130) {
  throw new Error(`review is ${[...REVIEW].length} characters, outside the 1-130 gate`);
}
writeFileSync("/output/entry.txt", REVIEW, "utf8");
