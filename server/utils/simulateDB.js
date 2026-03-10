function simulateDBQuery(fn) {
  return new Promise((resolve) => {
    const delay = Math.floor(Math.random() * 600) + 300;

    setTimeout(() => {
      resolve(fn());
    }, delay);
  });
}

module.exports = simulateDBQuery;
