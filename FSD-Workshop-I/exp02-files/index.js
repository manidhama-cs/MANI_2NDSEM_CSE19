// Experiment 2: Create, read, update and delete a file using fs.
const fs = require("node:fs/promises");
const path = require("node:path");

async function main() {
  const file = path.join(__dirname, "student.txt");

  await fs.writeFile(file, "Name: Mani\nCourse: B.Tech CSE\n", "utf8");
  console.log("CREATE:", await fs.readFile(file, "utf8"));

  await fs.appendFile(file, "Workshop: FSD-I\n", "utf8");
  console.log("UPDATE:", await fs.readFile(file, "utf8"));

  await fs.unlink(file);
  console.log("DELETE: student.txt removed");
}

main().catch((error) => {
  console.error("File operation failed:", error.message);
  process.exitCode = 1;
});
