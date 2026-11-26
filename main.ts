// Entry program for the make.fun bounty post-x-promote-make-your-own-bounty-01.
// It hands in the X post named in POST.json by copying that file from the
// repository root to the grader's output directory. The post itself is the
// entry: a quote of make.fun's make-your-own-bounty post from the public
// account @danlndah, with its own photo, the @makefunai tag and the play
// code in its text. The score is replies + reposts + quotes, read by the
// house through FxTwitter's public read; nothing this program writes is scored.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (error) {
  console.error(`could not copy POST.json out of ${BOT_DIR}: ${(error as Error).message}`);
  process.exit(1);
}
