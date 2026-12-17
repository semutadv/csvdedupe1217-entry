// Entry for the make.fun CSV dedupe sprint.
// The entry text is itself the judged Node program (main.mjs):
// one pass, a Set of whole lines, first occurrence wins.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// main.mjs - CSV dedupe: header once, first occurrence wins.
// One pass, Set of whole lines: O(n) time, O(unique) memory;
// no field parsing, so quotes/spacing stay byte-identical.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const name = readdirSync('/input').find((f) => f.endsWith('.in')); // <id>.in
if (!name) process.exit(0);
const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
const [header, ...rows] = lines;
const seen = new Set(), out = header === undefined ? [] : [header];
for (const row of rows)
  if (!seen.has(row)) { seen.add(row); out.push(row); }
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + name.slice(0, -3) + '.out', // newline-ended
  out.length ? out.join('\\n') + '\\n' : '');`;

const outDir = process.env.OUTPUT_DIR || "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
// Clear contents only: the output dir may be a mount point.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), entry);
