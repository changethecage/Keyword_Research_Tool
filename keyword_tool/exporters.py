"""Export keyword ideas to CSV and JSON."""

from __future__ import annotations

import csv
import json
from pathlib import Path

from .engine import KeywordIdea


def export_csv(ideas: list[KeywordIdea], path: str | Path) -> Path:
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=["keyword", "source", "word_count", "intent", "score"],
        )
        writer.writeheader()
        for idea in ideas:
            writer.writerow(idea.to_dict())
    return path


def export_json(ideas: list[KeywordIdea], path: str | Path) -> Path:
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    payload = [idea.to_dict() for idea in ideas]
    path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    return path
