#!/usr/bin/env python3
"""Ensure every docs page has valid Nimbus frontmatter after parallel translation."""

import json
import re
from pathlib import Path

ROOT = Path("D:/vibe/netbird-cn/src/content/docs")
H1_RE = re.compile(r"^#\s+(.+?)\s*$", re.M)


def title_from(text: str, path: Path) -> str:
    match = H1_RE.search(text)
    if match:
        title = re.sub(r"[`*_\[\]()]", "", match.group(1)).strip()
        if title:
            return title
    return path.stem.replace("-", " ").replace("_", " ").title()


def main() -> None:
    fixed = []
    for path in sorted(ROOT.rglob("*.mdx")):
        text = path.read_text(encoding="utf-8")
        lines = text.splitlines()
        has_fm = bool(lines) and lines[0].strip() == "---"
        if has_fm:
            end = next((i for i in range(1, len(lines)) if lines[i].strip() == "---"), None)
            if end is not None and any(
                re.match(r"^title:\s*\S", line) for line in lines[1:end]
            ):
                continue
            if end is not None:
                text = "\n".join(lines[end + 1 :]).lstrip("\n")
        title = title_from(text, path)
        fm = (
            "---\n"
            f"title: {json.dumps(title, ensure_ascii=False)}\n"
            'description: "NetBird 中文文档：安装、配置、管理与自托管指南。"\n'
            "---\n\n"
        )
        path.write_text(fm + text.lstrip("\n"), encoding="utf-8")
        fixed.append(path.relative_to(ROOT).as_posix())
    print(f"checked {len(list(ROOT.rglob('*.mdx')))} pages, repaired {len(fixed)}")
    for item in fixed:
        print(" -", item)


if __name__ == "__main__":
    main()
