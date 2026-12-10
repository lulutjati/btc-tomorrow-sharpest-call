// BTC Tomorrow: The Sharpest One-Line Call
// Writes one sentence (<=160 chars): an exact BTC/USD close call for
// tomorrow (Dec 11, 2026) plus the single catalyst behind it.
//
// Context at build time (Dec 10, 2026): BTC reclaimed $50,000, up ~6% in
// 24h (range $46,831-$51,100), the day after the Fed's Dec 9 25bp hike.
// The November CPI print lands today at 8:30am ET — the week's big
// scheduled catalyst — and a cool print extends the relief rally into
// tomorrow's close, with spot ETF inflows chasing the $51,000 breakout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin closes tomorrow at $52,400 as a cooler-than-expected November CPI print unleashes spot ETF inflows above the $51,000 breakout.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the scorer only accepts 1-160 UTF-8 chars, so fail loudly here
// rather than shipping an entry the gate would refuse.
if (CALL.length < 1 || CALL.length > 160 || !CALL.trim()) {
  throw new Error(`entry.txt must be 1-160 chars, got ${CALL.length}`);
}
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");

console.log(`Wrote ${CALL.length} chars to ${join(outDir, "entry.txt")}`);
console.log(CALL);
