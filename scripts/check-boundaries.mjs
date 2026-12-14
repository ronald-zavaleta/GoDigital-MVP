import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const forbidden = [
  ["packages/domain-core", /@godigital\/(provider-sdk|persistence)/],
  ["packages/financial-domain", /apps\//],
  ["packages/authority", /@godigital\/financial-domain/],
  ["packages/integration-contracts", /temporal/i]
];

const problems = [];

async function filesUnder(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await filesUnder(p));
    else if (/\.(ts|tsx|mjs)$/.test(entry.name)) out.push(p);
  }
  return out;
}

for (const [root, pattern] of forbidden) {
  for (const file of await filesUnder(root)) {
    const text = await readFile(file, "utf8");
    if (pattern.test(text)) problems.push(`${file}: forbidden dependency boundary ${pattern}`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("architecture boundaries: PASS");
