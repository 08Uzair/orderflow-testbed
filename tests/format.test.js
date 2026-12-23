"use strict";

const test = require("node:test");
const assert = require("node:assert");
const { money, slug, truncate } = require("../src/utils/format");

test("money renders cents as currency", () => {
  assert.strictEqual(money(1999), "$19.99");
  assert.strictEqual(money(0), "$0.00");
});

test("slug collapses punctuation", () => {
  assert.strictEqual(slug("  Earl Grey -- Loose Leaf! "), "earl-grey-loose-leaf");
});

test("truncate leaves short strings alone", () => {
  assert.strictEqual(truncate("short", 10), "short");
});
