const EventEmitter = require('events');
const emitter = new EventEmitter();

// Custom events
emitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

emitter.on('exit', (code) => {
    console.log(`Exit event received with code ${code}.`);
});

emitter.emit('greet', 'Student');
emitter.emit('exit', 0);

// Multiple listeners
const button = new EventEmitter();

button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

button.emit('click');

// Node.js event loop
console.log('1. Synchronous start');

process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');