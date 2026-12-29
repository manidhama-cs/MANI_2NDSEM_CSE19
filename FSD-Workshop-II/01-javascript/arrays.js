const subjects = ["HTML", "CSS", "JavaScript"];

const upperCaseSubjects = subjects.map((subject) => subject.toUpperCase());
const longNames = subjects.filter((subject) => subject.length > 3);

console.log("All:", upperCaseSubjects);
console.log("Long names:", longNames);
