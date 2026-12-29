const path = require("node:path");

const filePath = path.join("data", "students", "records.json");
console.log("Path:", filePath);
console.log("Extension:", path.extname(filePath));
console.log("File name:", path.basename(filePath));
