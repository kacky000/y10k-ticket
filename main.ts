import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the day the world ends, and a short funny reason.
const LIMIT = 200;
const text = "December 31, 9999: every date field on Earth runs out of digits, and the ticket to fix it is still marked \"low priority, plenty of time.\"";

const n = [...text].length;
if (n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
