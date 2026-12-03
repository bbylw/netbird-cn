#!/usr/bin/env python3
"""Basic QA for translated Nimbus docs: frontmatter, fences, Chinese coverage."""

import re
from pathlib import Path

ROOT = Path("D:/vibe/netbird-cn/src/content/docs")


def main() -> None:
    files = sorted(ROOT.rglob("*.mdx"))
    issues = []
    for path in files:
        text = path.read_text(encoding="utf-8")
        rel = path.relative_to(ROOT).as_posix()
        if not text.startswith("---\n"):
            issues.append((rel, "missing frontmatter"))
            continue
        end = text.find("\n---\n", 4)
        if end == -1:
            issues.append((rel, "unterminated frontmatter"))
            continue
        if not re.search(r"^title:\s*\S", text[4:end], re.M):
            issues.append((rel, "missing title"))
        body = text[end + 5 :]
        if text.count("```") % 2:
            issues.append((rel, "unbalanced code fences"))
        if not re.search(r"[\u4e00-\u9fff]", body):
            issues.append((rel, "no Chinese text"))
    print(f"checked {len(files)} pages; {len(issues)} issues")
    for rel, issue in issues[:80]:
        print(f"  {rel}: {issue}")


if __name__ == "__main__":
    main()
