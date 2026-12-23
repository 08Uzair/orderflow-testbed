"use strict";

const { pool } = require("./connection");

async function ordersForUser(userId, limit = 50) {
  const result = await pool.query(
    `SELECT o.id, o.total_cents, o.created_at,
            json_agg(json_build_object('sku', i.sku, 'qty', i.qty)) AS items
       FROM orders o
       LEFT JOIN order_items i ON i.order_id = o.id
      WHERE o.user_id = $1
   GROUP BY o.id
   ORDER BY o.created_at DESC
      LIMIT $2`,
    [userId, limit],
  );
  return result.rows;
}

async function skuLevels(skus) {
  const result = await pool.query("SELECT sku, on_hand FROM inventory WHERE sku = ANY($1)", [skus]);
  return new Map(result.rows.map((row) => [row.sku, row.on_hand]));
}

module.exports = { ordersForUser, skuLevels };
