"""Command-line interface for the Keyword Research Tool."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from .engine import research_keywords
from .exporters import export_csv, export_json


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="keyword-tool",
        description="Research and expand seed keywords into scored idea lists.",
    )
    parser.add_argument(
        "seeds",
        nargs="+",
        help="One or more seed keywords (quote multi-word seeds).",
    )
    parser.add_argument(
        "-o",
        "--output",
        default="output/keywords.csv",
        help="Output file path (.csv or .json). Default: output/keywords.csv",
    )
    parser.add_argument(
        "--no-autocomplete",
        action="store_true",
        help="Skip Google Autocomplete (offline modifier-only mode).",
    )
    parser.add_argument(
        "--max-per-seed",
        type=int,
        default=80,
        help="Soft target for ideas gathered around each seed.",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=0,
        help="Optional hard limit on total results (0 = no limit).",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)

    ideas = research_keywords(
        args.seeds,
        use_autocomplete=not args.no_autocomplete,
        max_per_seed=args.max_per_seed,
    )
    if args.limit and args.limit > 0:
        ideas = ideas[: args.limit]

    out = Path(args.output)
    if out.suffix.lower() == ".json":
        path = export_json(ideas, out)
    else:
        if out.suffix.lower() != ".csv":
            out = out.with_suffix(".csv")
        path = export_csv(ideas, out)

    print(f"Found {len(ideas)} keyword ideas")
    print(f"Saved to {path.resolve()}")
    print()
    print("Top 15:")
    for idea in ideas[:15]:
        print(f"  [{idea.score:>3}] {idea.keyword}  ({idea.intent}, {idea.source})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
