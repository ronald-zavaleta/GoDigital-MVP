import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const roots = ["apps", "packages", "scripts", "tests"];
const problems = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) await walk(p);
    else if (/\.(ts|mjs|json|ya?ml|md)$/.test(entry.name)) {
      const text = await readFile(p, "utf8");
      if (/\t/.test(text)) problems.push(`${p}: contains tab characters`);
      if (/[ \t]+$/m.test(text)) problems.push(`${p}: contains trailing whitespace`);
    }
  }
}

for (const root of roots) await walk(root);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("foundation lint: PASS");
