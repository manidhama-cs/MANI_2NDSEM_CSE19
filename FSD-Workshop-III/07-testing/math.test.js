const test = require("node:test");
const assert = require("node:assert/strict");
const { add } = require("./math");

test("adds two positive numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("adds a negative number", () => {
  assert.equal(add(-2, 5), 3);
});

test("rejects non-number input", () => {
  assert.throws(() => add("2", 3), TypeError);
});
