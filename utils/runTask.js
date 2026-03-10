async function runTasks(tasks, concurrency) {
  if (!Array.isArray(tasks)) {
    throw new Error("tasks must be array");
  }

  const results = new Array(tasks.length);
  let index = 0;

  async function worker() {
    while (index < tasks.length) {
      const current = index++;

      try {
        results[current] = await tasks[current]();
      } catch (err) {
        results[current] = { error: err.message };
      }
    }
  }

  const workers = [];

  for (let i = 0; i < concurrency; i++) {
    workers.push(worker());
  }

  await Promise.all(workers);

  return results;
}

module.exports = { runTasks };

const tasks = [
  () => new Promise((val) => setTimeout(() => val("task 1"), 1000)),
  () => new Promise((val) => setTimeout(() => val("task 2"), 500)),
  () => new Promise((val) => setTimeout(() => val("task 3"), 800)),
  () => new Promise((val) => setTimeout(() => val("task 4"), 300)),
];

runTasks(tasks, 2).then((val) => {
  console.log("result:", val);
});
