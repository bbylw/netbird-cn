#!/usr/bin/env python3
"""Create Chinese landing pages for top-level docs sections that lack index.mdx."""

import json
import re
from pathlib import Path

ROOT = Path("D:/vibe/netbird-cn/src/content/docs")
LABELS = {
    "about-netbird": "认识 NetBird",
    "client": "客户端指南",
    "help": "帮助与排障",
    "ipa": "API 参考",
    "manage": "管理与配置",
    "selfhosted": "自托管部署",
}
INTRO = {
    "about-netbird": "了解 NetBird 的工作原理、架构优势，以及它与传统 VPN 的区别。",
    "client": "在各类平台上安装、登录和配置 NetBird 客户端。",
    "help": "常见问题、连接诊断、调试包收集与故障排查指南。",
    "ipa": "NetBird 公开 API 的端点、参数与响应说明。",
    "manage": "管理用户、设备、访问策略、路由、DNS、SSH 与审计日志。",
    "selfhosted": "从零部署自托管 NetBird，配置身份提供者、证书与生产环境运维。",
}


def title_of(path: Path) -> str:
    text = path.read_text(encoding="utf-8")
    match = re.search(r"^title:\s*(.+)$", text[:600], re.M)
    if match:
        return json.loads(match.group(1)) if match.group(1).strip().startswith('"') else match.group(1).strip()
    return path.stem


def main() -> None:
    for directory, label in LABELS.items():
        folder = ROOT / directory
        index = folder / "index.mdx"
        if index.exists():
            continue
        children = sorted(folder.rglob("*.mdx"))
        lines = [
            "---",
            f'title: "{label}"',
            f'description: "NetBird 中文文档：{INTRO[directory]}"',
            "sidebar:",
            "  group:",
            f'    label: "{label}"',
            "---",
            "",
            f"# {label}",
            "",
            INTRO[directory],
            "",
            "## 本分类文档",
            "",
        ]
        shown = 0
        for child in children:
            if child == index or child.name == "index.mdx" and child.parent == folder:
                continue
            rel = child.relative_to(folder).with_suffix("").as_posix()
            lines.append(f"- [{title_of(child)}](/{directory}/{rel}/)")
            shown += 1
            if shown >= 40:
                break
        if shown == 0:
            lines.append("- 暂无文档")
        index.write_text("\n".join(lines) + "\n", encoding="utf-8")
        print("created", index.relative_to(ROOT), shown, "links")


if __name__ == "__main__":
    main()
