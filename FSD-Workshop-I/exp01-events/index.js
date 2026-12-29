// Experiment 1: Node.js EventEmitter, DOM-like events and event loop.
const EventEmitter = require("node:events");

const appEvents = new EventEmitter();

appEvents.on("greet", (name) => console.log(`Hello, ${name}!`));
appEvents.on("exit", (code) => console.log(`Exit requested with code ${code}.`));

appEvents.emit("greet", "Mani");
appEvents.emit("exit", 0);

// DOM-like event handling: listeners react to named events.
const button = new EventEmitter();
button.on("click", () => console.log("Button click handled."));
button.emit("click");

// Event-loop ordering demonstration. Exact ordering between setTimeout(0)
// and setImmediate can vary depending on the execution context.
process.nextTick(() => console.log("process.nextTick"));
Promise.resolve().then(() => console.log("Promise microtask"));
setTimeout(() => console.log("setTimeout"), 0);
setImmediate(() => console.log("setImmediate"));
console.log("Synchronous code");
