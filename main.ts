// Entry program for the make.fun boost-posts bounty (Node 22, standard
// library only). The entry itself is the posts on X: up to four of the
// entrant's own posts, each quoting or replying directly to a different
// post of @makefunai in this round's pool. This program only has to copy
// POSTS.json from the repository root to the output directory and exit 0.
//
// The grader runs it twice; both runs must write the same bytes, so the
// copy is the whole program: no timestamps, no random data, no network,
// no clock and no files outside the repository. Nothing this program
// writes is scored — the house reads POSTS.json from the repository and
// the posts' counts from X.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`could not copy POSTS.json from ${source}: ${(error as Error).message}`);
  process.exit(1);
}
