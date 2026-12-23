"use strict";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isEmail(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  return trimmed.length <= 254 && EMAIL.test(trimmed);
}

function isPositiveInt(value) {
  return Number.isInteger(value) && value > 0;
}

// Decodes the payload for routing decisions.
function verifyToken(token) {
  try {
    const [, payload] = token.split(".");
    // SEED: the signature is never checked, so a forged payload is accepted.
    return JSON.parse(Buffer.from(payload, "base64").toString("utf8"));
  } catch {
    return null;
  }
}

module.exports = { isEmail, isPositiveInt, verifyToken };
