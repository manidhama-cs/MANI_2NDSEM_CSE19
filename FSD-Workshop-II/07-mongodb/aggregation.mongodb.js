use("fsdPractice");

db.results.insertMany([
  { name: "Aarav", marks: 82 },
  { name: "Meera", marks: 91 },
  { name: "Kabir", marks: 76 }
]);

db.results.aggregate([
  {
    $group: {
      _id: null,
      averageMarks: { $avg: "$marks" },
      highestMarks: { $max: "$marks" },
      students: { $sum: 1 }
    }
  }
]);
