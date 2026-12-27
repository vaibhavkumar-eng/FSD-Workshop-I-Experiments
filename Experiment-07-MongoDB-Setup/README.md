
# Experiment 07: MongoDB Database and Collection Setup

## Aim
To create a MongoDB database named studentDB and a collection named students.

## Tools Used
- MongoDB
- MongoDB Shell (mongosh)

## Procedure
1. Connect to the local MongoDB server using mongosh.
2. Switch to the studentDB database.
3. Create the students collection.
4. Insert a sample student document.
5. Retrieve the document and verify the database and collection.

## Commands

```javascript
use studentDB

db.createCollection("students")

db.students.insertOne({
    name: "Vaibhav",
    branch: "ECE",
    year: 2,
    college: "ABES Engineering College"
})

db.students.find().pretty()

show dbs

show collections
```

## Output
The student document is displayed successfully.

## Result
Successfully created and verified the studentDB database and students collection.