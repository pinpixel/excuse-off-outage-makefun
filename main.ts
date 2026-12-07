import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "The deploy was green, the tests were green, the dashboard was green — I simply extended the greenness to the entire database.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(`wrote ${out} (${LINE.length} chars)`);
