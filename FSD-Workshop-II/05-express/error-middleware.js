const express = require("express");
const app = express();

app.get("/demo-error", (req, res, next) => {
  next(new Error("Example error"));
});

app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(3000, () => console.log("Listening on 3000"));
