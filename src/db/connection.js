"use strict";

const { Pool } = require("pg");

// Connection details come from the environment; nothing is committed.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: Number(process.env.DB_POOL_MAX || 10),
  idleTimeoutMillis: 30000,
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
});

pool.on("error", (err) => {
  console.error("idle client error", err.message);
});

module.exports = { pool };
