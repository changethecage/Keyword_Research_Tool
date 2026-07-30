"""Allow `python -m keyword_tool` to run the CLI."""

from .cli import main

raise SystemExit(main())
