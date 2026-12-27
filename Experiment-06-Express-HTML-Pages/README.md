# Experiment 06: Express Server Serving Separate HTML Pages

## Aim
To create an Express.js server that serves separate HTML pages using routing and the File System module.

## Technologies Used
- Node.js
- Express.js
- HTML
- File System (fs)

## Routes
| Route | Output |
|-------|--------|
| / | Home Page |
| /about | About Page |
| /contact | Contact Page |
| /services | 404 Page Not Found |

## Procedure
1. Initialize the Node.js project.
2. Install Express.js.
3. Create HTML files inside the public folder.
4. Configure routes in server.js.
5. Read HTML files asynchronously using fs.
6. Handle 404 and 500 errors.
7. Run the server and test the routes.

## Run the Project
npm install

node server.js

## Server URL
http://localhost:3001

## Result
Successfully implemented an Express.js server serving multiple HTML pages with error handling.