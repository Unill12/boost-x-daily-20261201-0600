// Boost make.fun's newest posts on X — entry for boost-x-daily-20261201-0600 (Node 22, standard library only).
// This program copies POSTS.json from the repository root to /output/POSTS.json and exits 0, which is all the
// program has to do. The entry is the posts themselves: 4 posts of @oxzenoo on X, each quoting a different one of
// make.fun's newest posts on x.com/makefunai, carrying make.fun and the play code makefun-wardrobe-shrimp-spinner
// in each one's own words. The house reads POSTS.json from the repository, and the posts' reposts, quotes and likes
// from X. Nothing this program writes is scored.
//
// The 4 posts (in posting order):
//   1. https://x.com/oxzenoo/status/2127929153056059567 (quote of Dialed, 2127627216611860688)
//   2. https://x.com/oxzenoo/status/2127938315118846463 (quote of best game, 2127627469419401569)
//   3. https://x.com/oxzenoo/status/2127958603730727024 (quote of bring-the-humans-03, 2127569994498347319)
//   4. https://x.com/oxzenoo/status/2127971058741567628 (quote of CiteSure, 2127569594709884952)
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Verify the copy: read it back and confirm it lists the posts this entry hands in.
const copied = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8'));
const posts = Array.isArray(copied.posts) ? copied.posts : [];
if (posts.length === 0) {
  console.error('POSTS.json lists no posts');
  process.exit(1);
}
console.log(`POSTS.json copied: ${posts.length} post(s) listed.`);
