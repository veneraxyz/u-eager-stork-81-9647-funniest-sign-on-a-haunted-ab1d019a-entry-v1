// Funniest Sign on a Haunted Server Room Door
// One line, ≤120 chars: a warning sign the ghost itself would respect.
const ENTRY = "DO NOT REBOOT: the ghost likes the uptime at 666 days. Knock twice — if it knocks back, it wasn't the wind.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
