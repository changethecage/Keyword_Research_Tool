"""Core keyword research engine: expand seeds, score, and group ideas."""

from __future__ import annotations

import json
import re
import time
import urllib.parse
from dataclasses import asdict, dataclass
from typing import Iterable

import requests

PREFIXES = [
    "best",
    "top",
    "how to",
    "what is",
    "why",
    "cheap",
    "affordable",
    "free",
    "near me",
    "for beginners",
    "vs",
    "alternatives to",
]

SUFFIXES = [
    "guide",
    "tips",
    "tools",
    "software",
    "examples",
    "checklist",
    "template",
    "ideas",
    "strategy",
    "2026",
    "near me",
    "for beginners",
    "cost",
    "pricing",
]

QUESTION_STARTERS = [
    "how to",
    "what is",
    "why",
    "where to",
    "when to",
    "which",
    "can you",
    "does",
]


@dataclass
class KeywordIdea:
    keyword: str
    source: str
    word_count: int
    intent: str
    score: int

    def to_dict(self) -> dict:
        return asdict(self)


def _normalize(text: str) -> str:
    text = text.strip().lower()
    text = re.sub(r"\s+", " ", text)
    return text


def classify_intent(keyword: str) -> str:
    k = keyword.lower()
    if any(k.startswith(q) for q in QUESTION_STARTERS) or "?" in k:
        return "informational"
    if any(x in k for x in ("buy", "price", "pricing", "cost", "cheap", "deal", "discount", "coupon")):
        return "transactional"
    if any(x in k for x in ("best", "top", "vs", "review", "compare", "alternative")):
        return "commercial"
    if any(x in k for x in ("near me", "location", "in ")):
        return "local"
    return "informational"


def score_keyword(keyword: str, seed: str) -> int:
    """Heuristic opportunity score (0–100). Higher = often easier long-tail angle."""
    words = keyword.split()
    word_count = len(words)
    score = 40

    # Long-tail keywords tend to be less competitive
    if word_count >= 4:
        score += 25
    elif word_count == 3:
        score += 15
    elif word_count == 2:
        score += 5

    if keyword.startswith(tuple(QUESTION_STARTERS)):
        score += 10

    # Slight boost when seed appears (relevance)
    if seed and seed in keyword:
        score += 10

    # Penalize ultra-generic short head terms
    if word_count == 1:
        score -= 15

    return max(0, min(100, score))


def generate_modifiers(seed: str) -> list[str]:
    seed = _normalize(seed)
    ideas = [seed]
    for prefix in PREFIXES:
        ideas.append(f"{prefix} {seed}")
    for suffix in SUFFIXES:
        ideas.append(f"{seed} {suffix}")
    for q in QUESTION_STARTERS:
        ideas.append(f"{q} {seed}")
    return ideas


def autocomplete_probes(seed: str) -> list[str]:
    """Queries used only to elicit autocomplete suggestions (not final ideas)."""
    seed = _normalize(seed)
    probes = [seed]
    probes += [f"{seed} {s}" for s in SUFFIXES[:8]]
    probes += [f"{p} {seed}" for p in PREFIXES[:6]]
    probes += [f"{seed} {ch}" for ch in "abcdefghijklmnopqrstuvwxyz0123456789"]
    return probes


def fetch_google_suggestions(query: str, timeout: float = 8.0) -> list[str]:
    """Fetch Google Autocomplete suggestions for a query."""
    params = {
        "client": "firefox",
        "q": query,
        "hl": "en",
    }
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode(params)
    headers = {
        "User-Agent": "Mozilla/5.0 (compatible; KeywordResearchTool/1.0)",
    }
    try:
        resp = requests.get(url, headers=headers, timeout=timeout)
        resp.raise_for_status()
        data = resp.json()
        if isinstance(data, list) and len(data) > 1 and isinstance(data[1], list):
            return [_normalize(item) for item in data[1] if isinstance(item, str)]
    except (requests.RequestException, json.JSONDecodeError, ValueError, TypeError):
        return []
    return []


def research_keywords(
    seeds: Iterable[str],
    *,
    use_autocomplete: bool = True,
    max_per_seed: int = 80,
    delay_seconds: float = 0.15,
) -> list[KeywordIdea]:
    """Expand seed keywords into a deduplicated, scored idea list."""
    seen: set[str] = set()
    results: list[KeywordIdea] = []

    for raw_seed in seeds:
        seed = _normalize(raw_seed)
        if not seed:
            continue

        candidates: list[tuple[str, str]] = [(seed, "seed")]

        for mod in generate_modifiers(seed):
            candidates.append((mod, "modifier"))

        if use_autocomplete:
            for probe in autocomplete_probes(seed):
                for suggestion in fetch_google_suggestions(probe):
                    candidates.append((suggestion, "autocomplete"))
                time.sleep(delay_seconds)

        seed_count = 0
        for keyword, source in candidates:
            keyword = _normalize(keyword)
            if not keyword or keyword in seen:
                continue
            seen.add(keyword)
            idea = KeywordIdea(
                keyword=keyword,
                source=source,
                word_count=len(keyword.split()),
                intent=classify_intent(keyword),
                score=score_keyword(keyword, seed),
            )
            results.append(idea)
            seed_count += 1
            if seed_count >= max_per_seed:
                break

    results.sort(key=lambda x: (-x.score, x.keyword))
    return results
