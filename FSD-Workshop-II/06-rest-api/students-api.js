const express = require("express");
const app = express();
app.use(express.json());

let students = [{ id: 1, name: "Aarav" }];

app.get("/students", (req, res) => res.json(students));

app.get("/students/:id", (req, res) => {
  const student = students.find((item) => item.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

app.listen(3000, () => console.log("Students API on port 3000"));
