# Experiment 08: MongoDB CRUD Operations Using mongosh

## Aim
To perform Create, Read, Update and Delete operations
on the students collection in studentDB.

## Tools Used
- MongoDB
- MongoDB Shell (mongosh)

## Commands

### 1. Select Database
use studentDB

### 2. Insert Records
db.students.insertMany([
  { rollNo: "CSE101", name: "Aman", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Neha", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
])

### 3. Read All Records
db.students.find()

### 4. Find Students Older Than 20
db.students.find({ age: { $gt: 20 } })

### 5. Update a Student
db.students.updateOne(
  { rollNo: "CSE101" },
  { $set: { age: 20 } }
)

### 6. Verify Updated Record
db.students.findOne({ rollNo: "CSE101" })

### 7. Delete a Student
db.students.deleteOne({ rollNo: "CSE104" })

### 8. Verify Remaining Records
db.students.find()

## Result
Successfully performed and verified CRUD operations
using MongoDB Shell.

## Output
See ../output/Experiment-08-Mongosh-CRUD.png