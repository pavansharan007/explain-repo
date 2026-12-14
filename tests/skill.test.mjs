import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const root = fileURLToPath(new URL("../", import.meta.url));
const skill = join(root, "skills", "explain-repo");

function readText(path) {
  return readFileSync(path, "utf8").replaceAll("\r\n", "\n");
}

function markdownFiles(directory) {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => join(entry.parentPath, entry.name));
}

test("skill metadata follows the Agent Skills format", () => {
  const source = readText(join(skill, "SKILL.md"));
  const frontmatter = /^---\n([\s\S]*?)\n---\n(?=\s*\S)/.exec(source);
  assert.ok(frontmatter, "Expected YAML frontmatter followed by skill instructions");

  const { name, description, license } = parse(frontmatter[1]);
  assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(name.length <= 64);
  assert.equal(name, basename(skill));
  assert.equal(typeof description, "string");
  assert.ok(description.trim().length > 0 && description.length <= 1024);
  assert.equal(license, "MIT");
});

test("the installable folder includes its references and license", () => {
  const source = readText(join(skill, "SKILL.md"));
  for (const file of ["archetypes.md", "output-template.md"]) {
    assert.ok(source.includes(`](references/${file})`), `Missing reference to ${file}`);
    assert.ok(existsSync(join(skill, "references", file)), `Missing packaged ${file}`);
  }

  assert.equal(readText(join(skill, "LICENSE")), readText(join(root, "LICENSE")));
});

test("documentation links resolve in the checkout", () => {
  const files = [
    join(root, "README.md"),
    join(root, "CONTRIBUTING.md"),
    ...["docs", "examples", "skills"].flatMap((directory) => markdownFiles(join(root, directory))),
  ];

  for (const file of files) {
    const markdown = readText(file).replace(/^```[^\n]*\n[\s\S]*?^```[^\S\n]*$/gm, "");
    for (const [, target] of markdown.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(?:[a-z][a-z\d+.-]*:|#|\/)/i.test(target)) {
        continue;
      }

      const path = decodeURIComponent(target.split("#")[0]);
      assert.ok(existsSync(join(dirname(file), path)), `${relative(root, file)} links to missing ${target}`);
    }
  }
});
