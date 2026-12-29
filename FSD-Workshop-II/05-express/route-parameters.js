const express = require("express");
const app = express();

app.get("/students/:id", (req, res) => {
  res.json({ studentId: req.params.id });
});

app.listen(3000, () => console.log("Try /students/101"));
