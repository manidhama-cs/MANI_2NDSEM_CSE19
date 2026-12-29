# Experiment 4 — GraphQL API

Install dependencies from the workshop root with `npm install`, then run `node exp04-graphql/index.js`. Open http://localhost:4000/graphql and try:

```graphql
{ hello students { id name age } }
```

The example uses an in-memory array; data resets when the server restarts.
