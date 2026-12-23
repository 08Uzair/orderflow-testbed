# orderflow

A small multi-service order management app used as a test fixture.

It is deliberately imperfect: several routes and services carry realistic
defects so that code-review tooling has something to find.

## Layout

| Path         | What lives there                        |
|--------------|-----------------------------------------|
| `src/api`    | Express routes and middleware           |
| `src/services` | Business logic (payments, inventory)  |
| `src/db`     | Connection pooling and query helpers    |
| `web`        | Static storefront                       |
| `analytics`  | Python batch pipeline                   |
| `scripts`    | Migration and seed helpers              |

## Running

```bash
npm install
npm run migrate
npm start
```

Configuration is read from the environment; see `docs/API.md`.
