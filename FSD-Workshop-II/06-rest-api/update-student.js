const express = require("express");
const app = express();
app.use(express.json());

const students = [{ id: 1, name: "Aarav" }];

app.put("/students/:id", (req, res) => {
  const student = students.find((item) => item.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });

  const name = String(req.body.name || "").trim();
  if (!name) return res.status(400).json({ message: "Name is required" });

  student.name = name;
  res.json(student);
});

app.listen(3000, () => console.log("PUT /students/:id on port 3000"));
