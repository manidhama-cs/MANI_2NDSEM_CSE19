// Experiment 7: Create and inspect a MongoDB database and collection.
use("studentDB");

db.createCollection("students");
show collections;
db.students.countDocuments();
