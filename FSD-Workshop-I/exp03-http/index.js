// Experiment 3: Create a basic HTTP server and return status + headers.
const http = require("node:http");

const server = http.createServer((request, response) => {
  response.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "X-Practical": "FSD-Experiment-3"
  });
  response.end("Hello World");
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
