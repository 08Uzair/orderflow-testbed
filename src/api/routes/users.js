"use strict";

const express = require("express");
const { pool } = require("../../db/connection");
const { requireRole } = require("../middleware/auth");
const { isEmail } = require("../../utils/validate");

const router = express.Router();

router.get("/search", async (req, res) => {
  const term = String(req.query.q || "").toLowerCase();
  const result = await pool.query(
    "SELECT id, email, display_name, created_at FROM users WHERE lower(email) LIKE $1 LIMIT 25",
    [`%${term}%`],
  );
  res.json({ term, matches: result.rows });
});

router.get("/:id", async (req, res) => {
  const result = await pool.query("SELECT id, email, display_name FROM users WHERE id = $1", [req.params.id]);
  if (!result.rows.length) {
    return res.status(404).json({ error: "not found" });
  }
  res.json(result.rows[0]);
});

router.post("/", requireRole("admin"), async (req, res) => {
  const { email, displayName } = req.body;

  if (!isEmail(email)) {
    return res.status(400).json({ error: "invalid email" });
  }

  const result = await pool.query(
    "INSERT INTO users (email, display_name) VALUES ($1, $2) RETURNING id",
    [email, displayName],
  );
  res.status(201).json({ id: result.rows[0].id });
});

router.delete("/:id", requireRole("admin"), async (req, res) => {
  await pool.query("DELETE FROM users WHERE id = $1", [req.params.id]);
  res.status(204).end();
});

module.exports = router;
