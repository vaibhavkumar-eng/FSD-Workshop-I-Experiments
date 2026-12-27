import express from "express";
import { graphqlHTTP } from "express-graphql";
import { buildSchema } from "graphql";

const app = express();

// Sample student records
const students = [
    { id: "1", name: "Aarav", age: 20, branch: "CSE" },
    { id: "2", name: "Diya", age: 21, branch: "IT" },
    { id: "3", name: "Vaibhav", age: 20, branch: "ECE" }
];

// GraphQL Schema
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        age: Int!
        branch: String!
    }

    type Query {
        students: [Student]
        student(id: ID!): Student
    }
`);

// Resolver functions
const root = {
    students: () => students,

    student: ({ id }) =>
        students.find(student => student.id === id)
};

// GraphQL endpoint
app.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log("Server running at http://localhost:4000/graphql");
});
