import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";

const root = process.cwd();

test("npm scripts only point at files that exist", async () => {
  const { scripts } = JSON.parse(await readFile(path.join(root, "package.json"), "utf8")) as {
    scripts: Record<string, string>;
  };

  const missing: string[] = [];
  let checked = 0;

  for (const [name, command] of Object.entries(scripts)) {
    // glob（test/*.test.ts など）は実行時に展開されるので対象外
    for (const file of command.match(/[^\s"']+\.(?:mjs|cjs|js|ts|sh)(?=\s|$)/g) ?? []) {
      if (file.includes("*")) continue;
      checked += 1;
      await access(path.join(root, file)).catch(() => missing.push(`${name}: ${file}`));
    }
  }

  assert.ok(checked > 0, "no script file was checked");
  assert.deepEqual(missing, [], "npm scripts reference missing files");
});
