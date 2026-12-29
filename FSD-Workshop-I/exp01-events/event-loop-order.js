// A compact event-loop ordering example.
console.log("1. synchronous start");

setTimeout(() => console.log("4. timer callback"), 0);

Promise.resolve().then(() => console.log("3. promise microtask"));

process.nextTick(() => console.log("2. nextTick callback"));

console.log("1. synchronous end");
