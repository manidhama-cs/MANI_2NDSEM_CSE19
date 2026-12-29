const EventEmitter = require("node:events");
const events = new EventEmitter();

events.on("studentRegistered", (name) => {
  console.log(`${name} has registered.`);
});

events.emit("studentRegistered", "Aarav");
