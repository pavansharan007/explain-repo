import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const example = fileURLToPath(new URL("../examples/task-summary/", import.meta.url));

function run(inputPath) {
  const result = spawnSync(process.execPath, ["cli.mjs", inputPath], {
    cwd: example,
    encoding: "utf8",
  });
  assert.ifError(result.error);
  return result;
}

test("the example produces the documented summary", () => {
  const result = run("tasks.txt");
  assert.equal(result.status, 0);
  assert.equal(result.stderr, "");
  assert.deepEqual(JSON.parse(result.stdout), { total: 3, done: 1, open: 2 });
});

test("a malformed row reports its original line number and exits with status 1", (t) => {
  const directory = mkdtempSync(join(tmpdir(), "explain-repo-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const input = join(directory, "invalid tasks.txt");
  writeFileSync(input, "done: Valid\r\n\r\npending: Invalid\r\n", "utf8");

  const result = run(input);
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  assert.equal(result.stderr.trim(), "Invalid task on line 3");
});
