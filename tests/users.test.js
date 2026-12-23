"use strict";

const test = require("node:test");
const assert = require("node:assert");
const { isEmail, isPositiveInt } = require("../src/utils/validate");

test("isEmail accepts ordinary addresses", () => {
  assert.ok(isEmail("someone@example.com"));
});

test("isEmail rejects malformed input", () => {
  assert.ok(!isEmail("someone@"));
  assert.ok(!isEmail(""));
  assert.ok(!isEmail(null));
});

test("isPositiveInt rejects zero and floats", () => {
  assert.ok(isPositiveInt(3));
  assert.ok(!isPositiveInt(0));
  assert.ok(!isPositiveInt(2.5));
});
