// Boost X entry (boost-x-daily-20261213-2000): copies POSTS.json from the
// repository root to the output directory and exits 0. The entry itself is
// the four @TezanoID replies listed in POSTS.json, each a direct reply to a
// different @makefunai pool post, with each answered post liked from the
// same account. Nothing this program writes is scored.
//
// Score: likes + 2x reposts + 2x quotes across the four replies; the likes
// on the answered @makefunai posts are required but score nothing.
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
