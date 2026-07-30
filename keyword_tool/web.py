"""Simple local web UI for keyword research."""

from __future__ import annotations

import csv
import io

from flask import Flask, Response, render_template_string, request

from .engine import research_keywords

app = Flask(__name__)

PAGE = """
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Keyword Research Tool</title>
  <style>
    :root {
      --ink: #14231c;
      --muted: #4d6357;
      --paper: #f3f7f2;
      --panel: #ffffffcc;
      --line: #c7d5cc;
      --accent: #1f6b4a;
      --accent-2: #c45c26;
      --shadow: 0 18px 50px rgba(20, 35, 28, 0.12);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
      color: var(--ink);
      background:
        radial-gradient(1200px 600px at 10% -10%, #d9ebe0 0%, transparent 55%),
        radial-gradient(900px 500px at 100% 0%, #f0e0d2 0%, transparent 50%),
        linear-gradient(180deg, #eef4ef 0%, var(--paper) 45%, #e7efe8 100%);
    }
    .wrap {
      width: min(920px, calc(100% - 2rem));
      margin: 0 auto;
      padding: 3.5rem 0 4rem;
    }
    .brand {
      font-size: clamp(2.4rem, 6vw, 3.8rem);
      line-height: 0.95;
      letter-spacing: -0.03em;
      margin: 0 0 0.75rem;
    }
    .lede {
      margin: 0 0 2rem;
      max-width: 36rem;
      color: var(--muted);
      font-size: 1.1rem;
      line-height: 1.5;
    }
    form {
      background: var(--panel);
      backdrop-filter: blur(8px);
      border: 1px solid var(--line);
      box-shadow: var(--shadow);
      padding: 1.25rem;
      display: grid;
      gap: 0.85rem;
    }
    label {
      display: grid;
      gap: 0.35rem;
      font-size: 0.95rem;
      color: var(--muted);
    }
    input[type="text"] {
      width: 100%;
      border: 1px solid var(--line);
      background: #fff;
      color: var(--ink);
      padding: 0.85rem 0.95rem;
      font: inherit;
      font-size: 1.05rem;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
      justify-content: space-between;
    }
    .checks {
      display: flex;
      gap: 1rem;
      color: var(--muted);
      font-size: 0.95rem;
    }
    button {
      border: 0;
      background: var(--accent);
      color: #f7fbf8;
      padding: 0.85rem 1.25rem;
      font: inherit;
      font-size: 1rem;
      cursor: pointer;
    }
    button:hover { background: #18563b; }
    .meta {
      margin: 1.5rem 0 0.75rem;
      color: var(--muted);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      background: #fff;
      border: 1px solid var(--line);
      box-shadow: var(--shadow);
    }
    th, td {
      text-align: left;
      padding: 0.75rem 0.85rem;
      border-bottom: 1px solid var(--line);
      vertical-align: top;
    }
    th {
      font-size: 0.85rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--muted);
      background: #f7faf7;
    }
    tr:last-child td { border-bottom: 0; }
    .score {
      font-variant-numeric: tabular-nums;
      color: var(--accent-2);
      font-weight: 700;
    }
    .actions { margin-top: 1rem; }
    a.export {
      color: var(--accent);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    @media (max-width: 640px) {
      th:nth-child(3), td:nth-child(3),
      th:nth-child(4), td:nth-child(4) { display: none; }
    }
  </style>
</head>
<body>
  <main class="wrap">
    <h1 class="brand">Keyword Research Tool</h1>
    <p class="lede">Enter a seed topic. The tool expands modifiers and pulls autocomplete ideas into a scored list you can export.</p>

    <form method="post" action="/">
      <label>
        Seed keywords
        <input type="text" name="seeds" value="{{ seeds }}" placeholder="e.g. meal prep, remote work tools" required />
      </label>
      <div class="row">
        <div class="checks">
          <label><input type="checkbox" name="autocomplete" value="1" {% if autocomplete %}checked{% endif %} /> Use autocomplete</label>
        </div>
        <button type="submit">Research keywords</button>
      </div>
    </form>

    {% if ideas is not none %}
      <p class="meta">{{ ideas|length }} ideas found{% if seeds %} for “{{ seeds }}”{% endif %}.</p>
      {% if ideas %}
      <div class="actions">
        <a class="export" href="/export?seeds={{ seeds|urlencode }}&autocomplete={{ 1 if autocomplete else 0 }}">Download CSV</a>
      </div>
      <table>
        <thead>
          <tr>
            <th>Score</th>
            <th>Keyword</th>
            <th>Intent</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {% for idea in ideas %}
          <tr>
            <td class="score">{{ idea.score }}</td>
            <td>{{ idea.keyword }}</td>
            <td>{{ idea.intent }}</td>
            <td>{{ idea.source }}</td>
          </tr>
          {% endfor %}
        </tbody>
      </table>
      {% endif %}
    {% endif %}
  </main>
</body>
</html>
"""


def _parse_seeds(raw: str) -> list[str]:
    parts = [p.strip() for p in raw.replace("\n", ",").split(",")]
    return [p for p in parts if p]


@app.get("/")
def index():
    return render_template_string(
        PAGE,
        seeds="",
        autocomplete=True,
        ideas=None,
    )


@app.post("/")
def research():
    seeds_raw = request.form.get("seeds", "")
    autocomplete = request.form.get("autocomplete") == "1"
    seeds = _parse_seeds(seeds_raw)
    ideas = research_keywords(seeds, use_autocomplete=autocomplete) if seeds else []
    return render_template_string(
        PAGE,
        seeds=seeds_raw,
        autocomplete=autocomplete,
        ideas=ideas,
    )


@app.get("/export")
def export():
    seeds_raw = request.args.get("seeds", "")
    autocomplete = request.args.get("autocomplete", "1") == "1"
    seeds = _parse_seeds(seeds_raw)
    ideas = research_keywords(seeds, use_autocomplete=autocomplete) if seeds else []

    buf = io.StringIO()
    writer = csv.DictWriter(
        buf,
        fieldnames=["keyword", "source", "word_count", "intent", "score"],
    )
    writer.writeheader()
    for idea in ideas:
        writer.writerow(idea.to_dict())

    return Response(
        buf.getvalue(),
        mimetype="text/csv",
        headers={"Content-Disposition": "attachment; filename=keywords.csv"},
    )


def main() -> None:
    print("Keyword Research Tool")
    print("Open http://127.0.0.1:5000 in your browser")
    app.run(host="127.0.0.1", port=5000, debug=False)


if __name__ == "__main__":
    main()
