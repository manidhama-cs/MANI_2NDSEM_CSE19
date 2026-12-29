const student = {
  name: "Aarav",
  rollNumber: 101,
  marks: [78, 84, 91]
};

const total = student.marks.reduce((sum, mark) => sum + mark, 0);
console.log(student.name, "scored", total, "marks");
