"use strict";

const { pool } = require("../src/db/connection");

const SKUS = ["SKU-TEA-01", "SKU-MUG-02", "SKU-POT-03", "SKU-TIN-04"];

async function main() {
  for (const sku of SKUS) {
    await pool.query(
      "INSERT INTO inventory (sku, on_hand) VALUES ($1, $2) ON CONFLICT (sku) DO UPDATE SET on_hand = EXCLUDED.on_hand",
      [sku, 25],
    );
  }

  await pool.query(
    "INSERT INTO users (email, display_name) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING",
    ["demo@example.com", "Demo account"],
  );

  await pool.end();
  console.log(`seeded ${SKUS.length} skus`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
