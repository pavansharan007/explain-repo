import { readFile } from "node:fs/promises";
import { parseTasks } from "./parse-tasks.mjs";
import { summarizeTasks } from "./summarize-tasks.mjs";

async function main([inputPath]) {
  if (!inputPath) {
    throw new Error("Usage: node cli.mjs <tasks.txt>");
  }

  const contents = await readFile(inputPath, "utf8");
  const tasks = parseTasks(contents);
  console.log(JSON.stringify(summarizeTasks(tasks)));
}

main(process.argv.slice(2)).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
