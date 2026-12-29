// Experiment 8: CRUD operations on studentDB.students in mongosh.
use("studentDB");

db.students.insertMany([
  { rollNo: 101, name: "Aarav", age: 21, branch: "CSE" },
  { rollNo: 102, name: "Isha", age: 22, branch: "CSE" },
  { rollNo: 103, name: "Kabir", age: 19, branch: "ECE" },
  { rollNo: 104, name: "Meera", age: 23, branch: "CSE" },
  { rollNo: 105, name: "Rohan", age: 20, branch: "IT" }
]);

// Read students older than 20.
db.students.find({ age: { $gt: 20 } });

// Update one student's age.
db.students.updateOne({ rollNo: 101 }, { $set: { age: 22 } });

// Delete one student.
db.students.deleteOne({ rollNo: 105 });

// Verify the final collection.
db.students.find();
