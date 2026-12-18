import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "I'm late because my alarm clock, my phone, and my smartwatch held a " +
  "summit at 6 AM and voted to let me sleep. The alarm clock dissented. " +
  "The phone abstained; it was charging. Democracy is beautiful, but I " +
  "am the only one who pays for it — so I have brought coffee for the " +
  "entire office as reparations, which makes me, technically, the " +
  "most prepared person here.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
