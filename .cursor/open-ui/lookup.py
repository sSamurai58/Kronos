#!/usr/bin/env python3
"""Look up an Open UI guide path from the local index."""

import json
import sys
from pathlib import Path

INDEX = Path(__file__).resolve().parent / "index.json"
RAW = "https://raw.githubusercontent.com/21ar/open-ui/main/"


def find_app(apps: dict[str, str], key: str) -> tuple[str, str] | None:
    if key in apps:
        return key, apps[key]
    matches = [name for name in apps if name.lower() == key.lower()]
    if len(matches) == 1:
        return matches[0], apps[matches[0]]
    return None


def main() -> int:
    if len(sys.argv) != 3 or sys.argv[1] not in {"app", "entry"}:
        print("usage: lookup.py app <name> | entry <reference_code>", file=sys.stderr)
        return 2

    kind, key = sys.argv[1], sys.argv[2]
    data = json.loads(INDEX.read_text())

    if kind == "app":
        found = find_app(data["apps"], key)
        if found is None:
            print(f"not found: {key}", file=sys.stderr)
            return 1
        _, path = found
    else:
        path = data["entries"].get(key)
        if path is None:
            print(f"not found: {key}", file=sys.stderr)
            return 1

    print(path)
    print(RAW + path)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
