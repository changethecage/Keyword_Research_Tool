# Keyword Research Tool

A local keyword research tool you can clone from GitHub onto your desktop. Enter seed topics, expand them with modifiers and Google Autocomplete suggestions, score the ideas, and export CSV.

## Transfer to your desktop

### Option A — Clone with Git

```bash
git clone https://github.com/changethecage/Keyword_Research_Tool.git
cd Keyword_Research_Tool
```

### Option B — Download ZIP

1. Open https://github.com/changethecage/Keyword_Research_Tool
2. Click **Code → Download ZIP**
3. Unzip the folder anywhere on your computer
4. Open a terminal in that folder

## Setup (once)

Requires Python 3.10+.

```bash
python3 -m venv .venv

# macOS / Linux
source .venv/bin/activate

# Windows (PowerShell)
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

## Run the web UI

```bash
python run_web.py
```

Then open [http://127.0.0.1:5000](http://127.0.0.1:5000).

## Run from the command line

```bash
# Research one or more seeds and save CSV
python -m keyword_tool "meal prep" "remote work tools" -o output/keywords.csv

# Offline mode (modifiers only, no network autocomplete)
python -m keyword_tool "coffee shop" --no-autocomplete -o output/coffee.json
```

### Useful flags

| Flag | Meaning |
|------|---------|
| `-o PATH` | Output `.csv` or `.json` |
| `--no-autocomplete` | Skip Google Autocomplete |
| `--limit N` | Cap total results |
| `--max-per-seed N` | Soft target per seed |

## What you get

Each idea includes:

- **keyword** — the phrase
- **source** — `seed`, `modifier`, or `autocomplete`
- **word_count** — useful for spotting long-tail terms
- **intent** — informational / commercial / transactional / local
- **score** — heuristic opportunity score (0–100)

Scores are local heuristics (long-tail + question shapes score higher). They are not live search-volume or difficulty data from a paid SEO API.

## Project layout

```
Keyword_Research_Tool/
├── README.md
├── requirements.txt
├── run_web.py              # local browser UI
└── keyword_tool/
    ├── engine.py           # research + scoring
    ├── exporters.py        # CSV / JSON export
    ├── cli.py              # command-line entry
    └── web.py              # Flask UI
```

## Notes

- Autocomplete needs an internet connection.
- Be polite with request volume; the tool already spaces autocomplete calls.
- Generated CSV/JSON files under `output/` are ignored by git.
