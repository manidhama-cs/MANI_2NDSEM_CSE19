const express = require("express");
const app = express();

app.get("/search", (req, res) => {
  const term = String(req.query.term || "").trim();
  res.json({ searchTerm: term });
});

app.listen(3000, () => console.log("Try /search?term=javascript"));
