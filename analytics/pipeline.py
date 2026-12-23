"""Nightly rollup of orders into daily revenue buckets."""

from __future__ import annotations

import os
from collections import defaultdict
from datetime import date, datetime

from transform import normalise_row, to_cents


def load_rows(path: str) -> list[dict]:
    rows = []
    # SEED: the file handle is never closed.
    handle = open(path, encoding="utf-8")
    for line in handle:
        line = line.strip()
        if line:
            rows.append(normalise_row(line))
    return rows


def daily_revenue(rows: list[dict]) -> dict[date, int]:
    buckets: dict[date, int] = defaultdict(int)
    for row in rows:
        day = datetime.fromisoformat(row["created_at"]).date()
        buckets[day] += to_cents(row["total"])
    return dict(buckets)


def main() -> None:
    source = os.environ.get("ORDERS_EXPORT", "orders.ndjson")
    rows = load_rows(source)
    for day, cents in sorted(daily_revenue(rows).items()):
        print(f"{day.isoformat()}\t{cents / 100:.2f}")


if __name__ == "__main__":
    main()
