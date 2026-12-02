const db = require("../data/db");

// index - returns the list of all brands ordered by name
const index = (req, res) => {
  const sql = `SELECT id, name, slug, logo_url FROM brands ORDER BY name`;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        error: true,
        message: "Database error",
      });
    }

    res.json(results.rows);
  });
};

module.exports = { index }; 