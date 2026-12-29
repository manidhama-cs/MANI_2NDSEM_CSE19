// Experiment 5: Handle GET, POST, PUT and DELETE with Node's HTTP module.
const http = require("node:http");

let students = [{ id: 1, name: "Mani" }];

function sendJson(response, status, data) {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(data));
}

async function readBody(request) {
  let body = "";
  for await (const chunk of request) body += chunk;
  return body ? JSON.parse(body) : {};
}

const server = http.createServer(async (request, response) => {
  try {
    if (request.method === "GET" && request.url === "/students") {
      return sendJson(response, 200, students);
    }
    if (request.method === "POST" && request.url === "/students") {
      const data = await readBody(request);
      if (!data.name) return sendJson(response, 400, { error: "name is required" });
      const student = { id: Date.now(), name: data.name };
      students.push(student);
      return sendJson(response, 201, student);
    }
    const match = request.url.match(/^\/students\/(\d+)$/);
    if (match && request.method === "PUT") {
      const id = Number(match[1]);
      const data = await readBody(request);
      const student = students.find((item) => item.id === id);
      if (!student) return sendJson(response, 404, { error: "Student not found" });
      if (data.name) student.name = data.name;
      return sendJson(response, 200, student);
    }
    if (match && request.method === "DELETE") {
      const id = Number(match[1]);
      const before = students.length;
      students = students.filter((item) => item.id !== id);
      return sendJson(response, students.length < before ? 200 : 404,
        students.length < before ? { message: "Student deleted" } : { error: "Student not found" });
    }
    return sendJson(response, 404, { error: "Route not found" });
  } catch {
    return sendJson(response, 400, { error: "Invalid JSON body" });
  }
});

server.listen(3001, () => console.log("REST-style routes: http://localhost:3001/students"));
