"use strict";

const { pool } = require("../src/db/connection");

const statements = [
  `CREATE TABLE IF NOT EXISTS users (
     id SERIAL PRIMARY KEY,
     email TEXT UNIQUE NOT NULL,
     display_name TEXT,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,
  `CREATE TABLE IF NOT EXISTS orders (
     id SERIAL PRIMARY KEY,
     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
     receipt TEXT,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,
  `CREATE TABLE IF NOT EXISTS order_items (
     order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
     sku TEXT NOT NULL,
     qty INTEGER NOT NULL CHECK (qty > 0),
     PRIMARY KEY (order_id, sku)
   )`,
  `CREATE TABLE IF NOT EXISTS inventory (
     sku TEXT PRIMARY KEY,
     on_hand INTEGER NOT NULL CHECK (on_hand >= 0)
   )`,
  `CREATE INDEX IF NOT EXISTS orders_user_created ON orders (user_id, created_at DESC)`,
];

async function main() {
  for (const sql of statements) {
    await pool.query(sql);
  }
  await pool.end();
  console.log(`applied ${statements.length} statements`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
