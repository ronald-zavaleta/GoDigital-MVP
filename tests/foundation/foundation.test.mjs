import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("production remains explicitly unauthorized in M0", async () => {
  const readme = await readFile("README.md", "utf8");
  assert.match(readme, /production deployment;/i);
  assert.match(readme, /not authorized/i);
});

test("workspace includes apps and packages", async () => {
  const workspace = await readFile("pnpm-workspace.yaml", "utf8");
  assert.match(workspace, /apps\/\*/);
  assert.match(workspace, /packages\/\*/);
});

test("package manager is pinned", async () => {
  const pkg = JSON.parse(await readFile("package.json", "utf8"));
  assert.equal(pkg.packageManager, "pnpm@12.29.0");
});
