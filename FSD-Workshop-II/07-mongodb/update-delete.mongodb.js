use("fsdPractice");

db.students.updateOne(
  { rollNo: 101 },
  { $set: { active: false } }
);

db.students.deleteOne({ rollNo: 103 });
db.students.find().sort({ rollNo: 1 });
