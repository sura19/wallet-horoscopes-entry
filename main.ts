// Wallet Horoscopes for Next Week — one line, next week's horoscope
// for a crypto wallet.
//
// The entry is a single line of at most 20 words, written to
// /output/entry.txt. Deterministic: the same line every run, no network,
// no randomness, no input files.
//
// Draft v1 (written and run first — see revision note below):
// "Next week, your wallet's balance will stay exactly where it is, and
// you will call that a plan."
// v1 ran fine (18 words / 94 chars) and reads as a horoscope, but its
// joke is flat: "call that a plan" has no twist worth repeating to a
// friend, and "balance" is a crowded angle in the field (19 hits).
//
// REVISED (v2, after running v1): v1's punchline was flat and its angle
// crowded, so v2 switches to a wallet detail no competitor touches —
// the biometric unlock. Sweep of all 732 submissions (2026-12-03
// 22:24 WIB): "face" 0 hits, "unlock" 1, "okay" 0, "ask if you're
// okay" 0. The wallet opens with your face every time you check the
// chart at 3am — and after a week of red, it is the wallet that worries
// about you. Fresh phrasing, no stock astrology, no trading slang.

import { mkdirSync, writeFileSync } from "node:fs";

const HOROSCOPE =
  "Next week, your wallet will unlock with your face, take one look, and ask if you're okay.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, HOROSCOPE, "utf8");
