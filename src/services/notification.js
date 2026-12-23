"use strict";

const logger = require("../utils/logger");

const templates = {
  orderPlaced: (order) => `Your order #${order.id} is confirmed.`,
  orderShipped: (order) => `Order #${order.id} shipped on ${order.shippedAt}.`,
  refundIssued: (order) => `A refund for order #${order.id} is on its way.`,
};

async function notify(user, template, payload) {
  const render = templates[template];
  if (!render) {
    throw new Error(`unknown template ${template}`);
  }

  logger.info("notify", { to: user.id, template });
  return { to: user.email, body: render(payload) };
}

module.exports = { notify, templates };
