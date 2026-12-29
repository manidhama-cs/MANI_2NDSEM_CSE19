// Experiment 9: Student REST API using Express and MongoDB.
require("dotenv").config();
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || "studentDB";
let students;

app.get("/students", async (_req, res) => {
  try {
    res.json(await students.find().toArray());
  } catch {
    res.status(500).json({ error: "Could not retrieve students" });
  }
});

app.post("/students", async (req, res) => {
  const { name, age, branch } = req.body;
  if (!name || !Number.isInteger(age) || !branch) {
    return res.status(400).json({ error: "name, integer age and branch are required" });
  }
  try {
    const result = await students.insertOne({ name, age, branch });
    res.status(201).json({ _id: result.insertedId, name, age, branch });
  } catch {
    res.status(500).json({ error: "Could not create student" });
  }
});

app.put("/students/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: "Invalid student ID" });
  const updates = {};
  for (const key of ["name", "age", "branch"]) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }
  if (!Object.keys(updates).length) return res.status(400).json({ error: "No fields to update" });
  try {
    const result = await students.updateOne(
      { _id: new ObjectId(req.params.id) }, { $set: updates }
    );
    if (!result.matchedCount) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student updated" });
  } catch {
    res.status(500).json({ error: "Could not update student" });
  }
});

app.delete("/students/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: "Invalid student ID" });
  try {
    const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });
    if (!result.deletedCount) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted" });
  } catch {
    res.status(500).json({ error: "Could not delete student" });
  }
});

async function start() {
  if (!uri) throw new Error("Set MONGODB_URI in your environment before starting the API.");
  const client = new MongoClient(uri);
  await client.connect();
  students = client.db(dbName).collection("students");
  const port = Number(process.env.PORT || 3003);
  app.listen(port, () => console.log(`Student API running at http://localhost:${port}`));
}

start().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
