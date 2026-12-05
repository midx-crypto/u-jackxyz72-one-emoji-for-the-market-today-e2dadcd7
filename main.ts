// One Emoji for the Market Today — entry program (Node 22, standard
// library only). It writes exactly one emoji to /output/entry.txt and
// nothing else: no words, no newline, no other characters.
//
// The pick is U+1FA78 DROP OF BLOOD: 🩸 — a bloodbath.
//
// Why this emoji, for this market, on this day (researched 5–6 Dec 2026,
// see STRATEGY.md): Bitcoin crashed to about $41,500–$41,900, its lowest
// since January 2024, down about 14% on 4 Dec and about 26% in seven days,
// with a record $3.76 billion of leveraged positions liquidated in one day
// (mostly longs, about 510,000 traders) and the Fear & Greed Index at 9,
// extreme fear. "Bloodbath" is the word every headline used for today.
// It is deadpan, legible at a glance, true about today's market rather
// than a vague mood, and it does not depend on the judge knowing any one
// news story: a bloodbath reads as a bloodbath even without the headlines.
//
// The gate takes UTF-8 text of 1 to 280 characters that is not only white
// space, and the judge reads exactly the bytes written, so write no line
// end you do not mean to show.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), '🩸');
