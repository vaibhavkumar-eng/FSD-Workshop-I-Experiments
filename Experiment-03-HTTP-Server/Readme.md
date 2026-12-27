# Experiment 03: Creating a Basic HTTP Server Using Node.js

## Aim
To create an HTTP server using Node.js and send an appropriate status code, response headers and response body.

## Requirements
- Node.js
- VS Code

## How to Run

```bash
node server.js
```

Open `http://localhost:3000` in your browser.

To verify the response headers:

```bash
curl.exe -i http://localhost:3000
```

## Output
- Status: 200 OK
- Content-Type: text/plain; charset=utf-8
- X-Workshop: FSD-Workshop-I
- Response body: Hello World

![Browser Output](../output/Experiment-03-Browser.png)

![Header Output](../output/Experiment-03-Headers.png)

## Result
Successfully created an HTTP server and verified its response body, status code and headers.