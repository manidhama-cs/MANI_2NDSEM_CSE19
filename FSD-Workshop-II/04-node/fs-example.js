const fs = require("node:fs");
const path = require("node:path");

const output = path.join(__dirname, "sample.txt");
fs.writeFileSync(output, "Node.js file system practice\n", "utf8");
const content = fs.readFileSync(output, "utf8");
console.log(content.trim());
