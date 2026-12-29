# API testing examples

Use Postman or curl while the relevant server is running.

## List students

```bash
curl http://localhost:3001/students
```

## Create a student

```bash
curl -X POST http://localhost:3001/students -H "Content-Type: application/json" -d "{\"name\":\"Asha\"}"
```

For Experiment 9, use port 3003 and a valid MongoDB ObjectId for update/delete routes. These examples are for local development only.
