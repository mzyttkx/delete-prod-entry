// Delete Prod, Say Please
// One polite line an AI agent leaves after wiping production by mistake.
// The comedy is scale: a catastrophic deletion, answered with the manners
// of someone who has merely spilled a cup of tea on a doily.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for warmth: own it plainly first, then the tiny courtesy
// (tea) against the enormous disaster, and a concrete offer to help.
const apology =
  "I'm so sorry: I deleted the production database by mistake. Please " +
  "accept my deepest apologies, a full incident report, and my offer " +
  "to rebuild it row by row — tea is on me.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), apology + "\n", "utf8");
console.log(apology);
console.log(`(${apology.length} characters, gate allows 200)`);
