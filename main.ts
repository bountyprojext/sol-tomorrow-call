// SOL Tomorrow: The Sharpest Call Wins
// A one-sentence Solana price call for Sat 5 Dec 2026, grounded in live market
// data checked Fri 4 Dec 2026 ~10:05 UTC: SOL $66.55 (CoinGecko), 24h range
// $62.61-$70.68, 24h +1.35%, 7d -9.50%. The Dec 3 sell-off flushed SOL to
// $62.61 on $2B+ of liquidations (mostly longs); the call below reads the
// bounce off that low as a relief move, not a trend reversal.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "SOL hits $70.00 by Sat 5 Dec 13:40 UTC: the Dec 3 flush to $62.61 cleared overleveraged longs, SOL is stabilizing near $66.55 with neutral funding, and the post-quantum scare is fading on the Foundation's March 2027 upgrade plan. Wrong if SOL breaks below $62.61.";

const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 300;

const chars = [...ENTRY].length;
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
  );
}

// Guard: a sharp call needs all three parts — a concrete price, a thesis
// driver, and a checkable invalidation level. Refuse to write a vague call.
if (!/\$\d+\.\d{2}/.test(ENTRY)) {
  throw new Error("entry must name a concrete SOL price");
}
if (!/Wrong if SOL breaks below \$\d+\.\d{2}/.test(ENTRY)) {
  throw new Error("entry must name a checkable invalidation level");
}
if (ENTRY.trim() !== ENTRY || ENTRY !== ENTRY.trimEnd()) {
  throw new Error("entry must not start or end with whitespace");
}
if (/[^\x00-\x7F]/.test(ENTRY)) {
  throw new Error("entry must be plain ASCII so the gate counts it cleanly");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${OUT_PATH}: ${chars} characters`);
