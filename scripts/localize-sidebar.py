#!/usr/bin/env python3
"""Give top-level docs directories Chinese sidebar labels."""

from pathlib import Path

ROOT = Path("D:/vibe/netbird-cn/src/content/docs")

LABELS = {
    "about-netbird": "认识 NetBird",
    "agent-network": "智能体网络",
    "client": "客户端指南",
    "get-started": "快速开始",
    "help": "帮助与排障",
    "ipa": "API 参考",
    "manage": "管理与配置",
    "selfhosted": "自托管部署",
    "use-cases": "使用场景",
}


def main() -> None:
    for directory, label in LABELS.items():
        index = ROOT / directory / "index.mdx"
        if not index.exists():
            continue
        text = index.read_text(encoding="utf-8")
        if "group:\n" in text[:600]:
            continue
        lines = text.splitlines()
        if lines and lines[0].strip() == "---":
            end = next(i for i in range(1, len(lines)) if lines[i].strip() == "---")
            lines[end:end] = ["sidebar:", "  group:", f'    label: "{label}"']
        index.write_text("\n".join(lines) + "\n", encoding="utf-8")
        print("labeled", directory)


if __name__ == "__main__":
    main()
