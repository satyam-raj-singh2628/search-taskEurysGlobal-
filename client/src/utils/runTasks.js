export async function runTasks(tasks, concurrency) {
  const results = new Array(tasks.length);
  let index = 0;
  let completed = 0;

  return new Promise((resolve) => {
    const runNext = async () => {
      if (index >= tasks.length) return;

      const currentIndex = index++;
      try {
        const result = await tasks[currentIndex]();
        results[currentIndex] = result;
      } catch (error) {
        results[currentIndex] = error;
      }

      completed++;
      if (completed === tasks.length) {
        resolve(results);
      } else {
        runNext();
      }
    };

    // Start initial batch
    for (let i = 0; i < Math.min(concurrency, tasks.length); i++) {
      runNext();
    }
  });
}
