const dataSet = require("../data/dataset");
const simulateDbQuery = require("../utils/simulateDB");

async function searchItems(query) {
  try {
    const results = await simulateDbQuery(() => {
      return dataSet.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase()),
      );
    });

    return results;
  } catch (error) {
    throw error;
  }
}

module.exports = { searchItems };
