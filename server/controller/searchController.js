const { searchItems } = require("../services/searchService");

async function search(req, res) {
  const query = (req.query.q || "").trim();

  if (!query) {
    return res.status(400).json({ error: "Query is required" });
  }

  try {
    const results = await searchItems(query);

    return res.json({
      query,
      results,
    });
  } catch (error) {
    console.error("Search error:", error);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
}

module.exports = { search };
