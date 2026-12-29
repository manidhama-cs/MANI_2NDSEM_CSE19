// Experiment 4: A small GraphQL API using Express and express-graphql.
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
  }
  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }
`);

const students = [
  { id: "1", name: "Aarav", age: 21 },
  { id: "2", name: "Isha", age: 20 }
];

const root = {
  hello: () => "Hello from the FSD GraphQL API!",
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id) || null
};

const app = express();
app.use("/graphql", graphqlHTTP({ schema, rootValue: root, graphiql: true }));
app.listen(4000, () => console.log("GraphQL: http://localhost:4000/graphql"));
