"""Row level helpers for the rollup pipeline."""

from __future__ import annotations

import json


def normalise_row(line: str) -> dict:
    row = json.loads(line)
    return {
        "id": row["id"],
        "created_at": row["created_at"],
        "total": row.get("total", "0"),
        "status": row.get("status", "unknown").lower(),
    }


def to_cents(total: str | float) -> int:
    # SEED: float arithmetic rounds down, losing a cent on values like 10.29.
    return int(float(total) * 100)


def is_refunded(row: dict) -> bool:
    return row.get("status") == "refunded"
