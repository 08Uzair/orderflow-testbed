# Architecture

Orderflow is three deployables sharing one Postgres database.

## Request path

```
client → express (src/api) → services (src/services) → pg pool (src/db)
```

`src/api` only parses and validates. Anything that touches money or stock
belongs in `src/services`, so the rules stay in one place.

## Services

**payment** talks to the external gateway. The key arrives through
`PAYMENT_API_KEY` in the environment.

**inventory** owns stock levels. Reservation happens before the charge, and
`release` puts stock back when a charge fails.

**notification** renders templates only; delivery is somebody else's problem.

## Analytics

`analytics/pipeline.py` reads a nightly NDJSON export and prints daily
revenue. It runs on the standard library so the cron box needs no wheels.

## Conventions

- Every query is parameterised.
- Errors bubble to the handler in `server.js`.
- Logs are one JSON object per line.
