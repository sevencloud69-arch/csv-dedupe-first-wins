// FIRST-WINS DEDUPE — hand-in program (Node 22, standard library only).
// The judged entry text is the complete Node program below: it reads a
// CSV from /input/<id>.in and writes the deduplicated CSV to
// /output/<id>.out, header once, exact duplicate rows removed keeping
// first occurrence and original order. This program writes that text to
// /output/entry.txt exactly as judged (under the 1000-character gate).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// FIRST-WINS DEDUPE — header once, exact duplicate rows dropped.
// One pass: a Set remembers every line already printed, so each row
// costs one hash lookup and first occurrences keep their order.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input").find((f) => f.endsWith(".in"));
const lines = readFileSync("/input/" + name, "utf8").split("\\n");
if (lines[lines.length - 1] === "") lines.pop(); // trailing empty line
const seen = new Set();
const kept = lines.filter((line) => !seen.has(line) && seen.add(line));
writeFileSync("/output/" + name.slice(0, -3) + ".out",
  kept.length ? kept.join("\\n") + "\\n" : "");
`;

if (entry.length > 1000) throw new Error(`entry is ${entry.length} chars, gate wants at most 1000`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`FIRST-WINS DEDUPE: wrote ${entry.length}-char entry.txt to ${outDir}`);
