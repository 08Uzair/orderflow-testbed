"use strict";

const { pool } = require("../db/connection");

// SEED: read and write are not in one transaction, so two concurrent
// reservations for the last unit both succeed.
async function reserve(items) {
  for (const item of items) {
    const current = await pool.query("SELECT on_hand FROM inventory WHERE sku = $1", [item.sku]);
    const onHand = current.rows[0] ? current.rows[0].on_hand : 0;

    if (onHand < item.qty) {
      throw new Error(`insufficient stock for ${item.sku}`);
    }

    await pool.query("UPDATE inventory SET on_hand = $1 WHERE sku = $2", [onHand - item.qty, item.sku]);
  }
}

async function release(items) {
  for (const item of items) {
    await pool.query("UPDATE inventory SET on_hand = on_hand + $1 WHERE sku = $2", [item.qty, item.sku]);
  }
}

module.exports = { reserve, release };
