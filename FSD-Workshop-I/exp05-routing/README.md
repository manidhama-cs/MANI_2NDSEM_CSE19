# Experiment 5 — HTTP method routing

Run `node index.js` and test the API at http://localhost:3001/students.

- GET `/students` lists students.
- POST `/students` creates one; send JSON such as `{"name":"Asha"}`.
- PUT `/students/1` updates the matching student.
- DELETE `/students/1` removes it.

The sample data is in memory and resets when the server restarts.
