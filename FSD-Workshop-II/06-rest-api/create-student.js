const express = require("express");
const app = express();
app.use(express.json());

const students = [];
let nextId = 1;

app.post("/students", (req, res) => {
  const name = String(req.body.name || "").trim();
  if (!name) return res.status(400).json({ message: "Name is required" });

  const student = { id: nextId++, name };
  students.push(student);
  res.status(201).json(student);
});

app.listen(3000, () => console.log("POST /students on port 3000"));
