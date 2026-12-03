#!/usr/bin/env python3
"""Prepare NetBird official MDX docs for the Chinese Nimbus site.

- copies src/pages/**/*.mdx from the upstream docs repo into src/content/docs/
- adds Nimbus-compatible frontmatter (title / description)
- drops upstream Next.js imports
- rewrites docs.netbird.io links to local routes (keeps docs-static images absolute)
- writes a manifest with one entry per page for the translation agents
"""

import json
import re
import sys
from pathlib import Path

SOURCE = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/nb-docs-src/src/pages")
TARGET = Path(
    sys.argv[2] if len(sys.argv) > 2 else "D:/vibe/netbird-cn/src/content/docs"
)
MANIFEST = Path(
    sys.argv[3] if len(sys.argv) > 3 else "D:/vibe/netbird-cn/scripts/docs-manifest.json"
)

IMPORT_RE = re.compile(r"^import[\s\S]*?\bfrom\s+[\"'][^\"']+[\"'];?\s*$", re.M)
H1_RE = re.compile(r"^#\s+(.+?)\s*$", re.M)
DOCS_LINK_RE = re.compile(r"\]\(https://docs\.netbird\.io/(?!docs-static/)([^)]*)\)")
FENCE_RE = re.compile(r"^\s*(```|~~~)")


def find_title(text: str, fallback: str) -> str:
    in_fence = False
    for line in text.splitlines():
        if FENCE_RE.match(line):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        match = re.match(r"^#\s+(.+?)\s*$", line)
        if match:
            title = match.group(1).strip()
            title = re.sub(r"[`*_\[\]()]", "", title)
            return title or fallback
    return fallback


def prepare(text: str, rel_path: str) -> str:
    text = IMPORT_RE.sub("", text)
    fallback = rel_path.rsplit("/", 1)[-1].replace("-", " ").replace("_", " ").title()
    title = find_title(text, fallback)
    text = DOCS_LINK_RE.sub(lambda m: "](" + "/" + m.group(1) + ")", text)
    quoted_title = json.dumps(title, ensure_ascii=False)
    frontmatter = (
        "---\n"
        f"title: {quoted_title}\n"
        'description: "NetBird 中文文档：安装、配置、管理与自托管指南。"\n'
        "---\n\n"
    )
    return frontmatter + text.lstrip("\n")


def main() -> None:
    if not SOURCE.exists():
        raise SystemExit(f"source not found: {SOURCE}")
    TARGET.mkdir(parents=True, exist_ok=True)
    files = sorted(SOURCE.rglob("*.mdx"))
    manifest = []
    for src in files:
        rel = src.relative_to(SOURCE).as_posix()
        text = src.read_text(encoding="utf-8")
        out = TARGET / rel
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(prepare(text, rel), encoding="utf-8")
        manifest.append(
            {
                "path": rel,
                "target": str(out),
                "bytes": out.stat().st_size,
                "title": json.loads(
                    out.read_text(encoding="utf-8").splitlines()[1].split(": ", 1)[1]
                ),
            }
        )
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"prepared {len(manifest)} pages -> {TARGET}")
    print(f"manifest -> {MANIFEST}")


if __name__ == "__main__":
    main()
