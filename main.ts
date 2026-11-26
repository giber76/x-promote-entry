// How the hand-in works: the entry is the X post itself, and this program's
// only job is to carry its address to the grader. POST.json holds that
// address (a quote of make.fun's post from @danlndah, with its own photo,
// the @makefunai tag and the play code in its text). The program copies the
// file byte-for-byte into the output directory; the house then reads the
// post's replies + reposts + quotes through FxTwitter's public read. Nothing
// this program writes is scored, so the copy must be exact and silent on
// success.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Resolve the two directories robustly: an empty env value is treated as
// unset, and the bot dir falls back to the grader's /bot directory.
// (No __dirname here on purpose: the entry runs as a .ts file under Node's
// type stripping, where __dirname may not exist.)
const envDir = (name: string): string | undefined => {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
};
const BOT_DIR = envDir('MAKEFUN_BOT_DIR') ?? '/bot';
const OUTPUT_DIR = envDir('MAKEFUN_OUTPUT_DIR') ?? '/output';
const POST_PATH = join(BOT_DIR, 'POST.json');
const OUT_PATH = join(OUTPUT_DIR, 'POST.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

// Fail loudly and specifically when the hand-in file is not there: a missing
// POST.json means the entry names no post at all, which the gate refuses,
// while an unreadable one means the file exists but cannot be copied, so
// the two cases get different messages instead of one generic failure.
if (!existsSync(POST_PATH)) {
  console.error(`POST.json is missing from the entry directory ${BOT_DIR}: nothing to hand in.`);
  process.exit(1);
}
try {
  copyFileSync(POST_PATH, OUT_PATH);
  if (!existsSync(OUT_PATH)) {
    throw new Error('copy reported success but the output file is not there');
  }
} catch (error) {
  console.error(`could not copy POST.json out of ${BOT_DIR}: ${(error as Error).message}`);
  process.exit(1);
}
