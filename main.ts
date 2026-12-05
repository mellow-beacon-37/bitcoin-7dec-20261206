// bitcoin-7dec-20261206 — Bitcoin Closing Price on 7 December (make.fun)
// drand anchor: quicknet round 34566639, chain 52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971
// Deterministic: no randomness, no clock, no network. Writes the entry text
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText =
  "The Binance BTC/USDT daily close on 7 December 2026 will be $44,175. " +
  "After the $40,783 washout low and $3.7B liquidation flush, dip buyers defend " +
  "the low and fear (Fear & Greed 9) eases, lifting price back above $44,000 as " +
  "the panic-driven sell-off stabilizes.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText, "utf8");
process.stdout.write(entryText);
