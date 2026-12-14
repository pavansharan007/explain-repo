export function parseTasks(contents) {
  const tasks = [];

  for (const [index, line] of contents.split(/\r?\n/).entries()) {
    if (line.trim() === "") {
      continue;
    }

    const task = /^(done|open):\s*(\S.*?)\s*$/.exec(line);
    if (!task) {
      throw new Error(`Invalid task on line ${index + 1}`);
    }

    const [, status, title] = task;
    tasks.push({ status, title });
  }

  return tasks;
}
