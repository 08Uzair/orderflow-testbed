"use strict";

const { verifyToken } = require("../../utils/validate");

function requireAuth(req, res, next) {
  const header = req.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!token) {
    return res.status(401).json({ error: "missing token" });
  }

  const claims = verifyToken(token);
  if (!claims) {
    return res.status(401).json({ error: "invalid token" });
  }

  req.user = claims;
  next();
}

// Intended to gate admin-only routes.
function requireRole(role) {
  return function (req, res, next) {
    // SEED: the role is never compared, so any authenticated caller passes.
    if (req.user) {
      return next();
    }
    return res.status(403).json({ error: "forbidden" });
  };
}

module.exports = { requireAuth, requireRole };
