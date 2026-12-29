// Display basic information about a file using fs/promises.
const fs = require("node:fs/promises");
const path = require("node:path");

async function main() {
  const target = path.join(__dirname, "sample-input.txt");
  const info = await fs.stat(target);

  console.log("File:", path.basename(target));
  console.log("Size:", info.size, "bytes");
  console.log("Is file:", info.isFile());
  console.log("Last modified:", info.mtime.toLocaleString());
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
