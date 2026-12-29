const express = require("express");
const app = express();

let students = [{ id: 1, name: "Aarav" }];

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const previousLength = students.length;
  students = students.filter((student) => student.id !== id);

  if (students.length === previousLength) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.status(204).send();
});

app.listen(3000, () => console.log("DELETE /students/:id on port 3000"));
