# Experiment 01: Node.js Event-Driven Programming and Event Loop

## Aim
To understand event-driven programming, custom event emitters, and the working of the Node.js event loop.

## Objectives
- Understand event-driven programming.
- Register and invoke custom event listeners.
- Simulate button click events.
- Understand process.nextTick(), setTimeout() and setImmediate().

## Requirements
- Node.js
- VS Code
- JavaScript

## Procedure
1. Initialize the Node.js project using `npm init -y`.
2. Import the built-in events module.
3. Create a custom EventEmitter.
4. Register greet, exit and click event listeners.
5. Schedule event loop callbacks.
6. Execute the program and observe the output.

## How to Run


node event-loop.js


## Output
![Experiment 01 Output](../output/Experiment-01.png)

## Observation
Synchronous code executes before queued callbacks. The nextTick callback executes before the timer and immediate callbacks. The relative order of setTimeout and setImmediate may vary.

## Result
Successfully implemented event-driven programming using the Node.js events module and observed the execution order of event loop callbacks.