export function summarizeTasks(tasks) {
  const done = tasks.filter(({ status }) => status === "done").length;
  return { total: tasks.length, done, open: tasks.length - done };
}
