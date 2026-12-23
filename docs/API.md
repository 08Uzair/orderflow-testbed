# HTTP API

All routes below require `Authorization: Bearer <token>`.

## Users

| Method | Path                | Notes                       |
|--------|---------------------|-----------------------------|
| GET    | `/api/users/search` | `?q=` substring on email    |
| GET    | `/api/users/:id`    | 404 when missing            |
| POST   | `/api/users`        | admin only, `{email, displayName}` |
| DELETE | `/api/users/:id`    | admin only                  |

## Orders

| Method | Path          | Notes                              |
|--------|---------------|------------------------------------|
| GET    | `/api/orders` | 100 most recent, with line items   |
| POST   | `/api/orders` | `{items: [{sku, qty, priceCents}], cardToken}` |

## Environment

| Variable              | Purpose                          |
|-----------------------|----------------------------------|
| `DATABASE_URL`        | Postgres connection string       |
| `DB_POOL_MAX`         | Pool size, default 10            |
| `DB_SSL`              | `true` to require TLS            |
| `PAYMENT_GATEWAY_URL` | Base URL of the charge API       |
| `PAYMENT_API_KEY`     | Injected at deploy time          |
| `LOG_LEVEL`           | debug, info, warn, error         |

Nothing in this table has a default that would work in production; the
deployment supplies every value.

## Pagination

`GET /api/orders` accepts `page` (1-based) and `size`. The default page size
is 25 and the maximum is 100.
