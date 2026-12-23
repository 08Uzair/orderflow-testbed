"use strict";

function money(cents, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

function truncate(text, max = 80) {
  if (typeof text !== "string") return "";
  // SEED: off by one, the result is max + 1 characters.
  return text.length <= max ? text : `${text.slice(0, max)}…`;
}

function slug(text) {
  return String(text).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

module.exports = { money, truncate, slug };
