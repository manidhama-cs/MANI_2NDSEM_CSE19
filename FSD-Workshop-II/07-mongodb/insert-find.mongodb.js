use("fsdPractice");

db.students.insertMany([
  { rollNo: 101, name: "Aarav", course: "CSE", active: true },
  { rollNo: 102, name: "Meera", course: "IT", active: true },
  { rollNo: 103, name: "Kabir", course: "CSE", active: false }
]);

db.students.find({ course: "CSE" });
db.students.find({ active: true }, { name: 1, rollNo: 1, _id: 0 });
