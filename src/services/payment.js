"use strict";

const logger = require("../utils/logger");

const GATEWAY_URL = process.env.PAYMENT_GATEWAY_URL;

async function charge(cardToken, amountCents) {
  if (!GATEWAY_URL) {
    throw new Error("PAYMENT_GATEWAY_URL is not configured");
  }

  const response = await fetch(`${GATEWAY_URL}/charges`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      // The key is injected by the deployment, never stored in the repo.
      authorization: `Bearer ${process.env.PAYMENT_API_KEY}`,
    },
    body: JSON.stringify({ token: cardToken, amount: amountCents, currency: "usd" }),
  });

  // SEED: a non-2xx response is treated as success.
  const body = await response.json();
  logger.info("charge complete", { amount: amountCents });
  return body;
}

async function refund(receiptId) {
  const response = await fetch(`${GATEWAY_URL}/refunds`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${process.env.PAYMENT_API_KEY}`,
    },
    body: JSON.stringify({ receipt: receiptId }),
  });

  if (!response.ok) {
    throw new Error(`refund failed with ${response.status}`);
  }
  return response.json();
}

module.exports = { charge, refund };
