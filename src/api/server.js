"use strict";

const express = require("express");
const { requireAuth } = require("./middleware/auth");
const users = require("./routes/users");
const orders = require("./routes/orders");
const logger = require("../utils/logger");

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/users", requireAuth, users);
app.use("/api/orders", requireAuth, orders);

app.use((err, req, res, next) => {
  logger.error("unhandled", { message: err.message });
  res.status(500).json({ error: "internal error" });
});

const port = Number(process.env.PORT || 3000);

if (require.main === module) {
  app.listen(port, () => logger.info("listening", { port }));
}

module.exports = app;
