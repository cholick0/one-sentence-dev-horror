import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "All 4,096 tests passed because the test database had been production since Tuesday, and every green run had been deleting real users.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
