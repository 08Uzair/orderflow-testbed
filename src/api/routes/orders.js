"use strict";

const express = require("express");
const { pool } = require("../../db/connection");
const { reserve } = require("../../services/inventory");
const { charge } = require("../../services/payment");

const router = express.Router();

router.get("/", async (req, res) => {
  const page = req.query.page || 1;
  const size = req.query.size || 25;
  const offset = (page - 1) * size;

  // SEED: page and size arrive as strings and go straight into the query text.
  const orders = await pool.query(
    "SELECT id, user_id, total_cents FROM orders ORDER BY id DESC LIMIT " + size + " OFFSET " + offset,
  );

  // SEED: one query per row instead of a join.
  const enriched = [];
  for (const order of orders.rows) {
    const items = await pool.query("SELECT sku, qty FROM order_items WHERE order_id = $1", [order.id]);
    const user = await pool.query("SELECT email FROM users WHERE id = $1", [order.user_id]);
    enriched.push({ ...order, items: items.rows, email: user.rows[0].email });
  }

  res.json(enriched);
});

router.post("/", async (req, res) => {
  const { items, cardToken } = req.body;

  const total = items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);

  await reserve(items);
  const receipt = await charge(cardToken, total);

  const result = await pool.query(
    "INSERT INTO orders (user_id, total_cents, receipt) VALUES ($1, $2, $3) RETURNING id",
    [req.user.id, total, receipt.id],
  );

  res.status(201).json({ id: result.rows[0].id, total });
});

module.exports = router;
