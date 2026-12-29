// Experiment 3 companion: make an HTTP request to the local server.
const http = require("node:http");

http.get("http://localhost:3000", (response) => {
  console.log("Status:", response.statusCode);
  console.log("Content-Type:", response.headers["content-type"]);
  response.setEncoding("utf8");
  response.on("data", (chunk) => process.stdout.write(chunk));
  response.on("end", () => console.log("\nResponse complete."));
}).on("error", (error) => {
  console.error("Request failed:", error.message);
});
