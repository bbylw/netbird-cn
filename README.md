<div align="center">
  <p align="center">
    <img width="234" src="https://raw.githubusercontent.com/netbirdio/netbird/main/docs/media/logo-full.png" alt="NetBird 标志"/>
  </p>
  <p align="center">
    <a href="https://sonarcloud.io/dashboard?id=netbirdio_netbird">
      <img src="https://sonarcloud.io/api/project_badges/measure?project=netbirdio_netbird&metric=alert_status" alt="SonarCloud 告警状态"/>
    </a>
    <a href="https://github.com/netbirdio/netbird/blob/main/LICENSE">
      <img src="https://img.shields.io/badge/license-BSD--3-blue" alt="BSD-3 许可证"/>
    </a>
    <a href="https://docs.netbird.io/discord-url">
      <img src="https://img.shields.io/badge/discord-@netbird-5865F2.svg?logo=discord&logoColor=white" alt="NetBird Discord"/>
    </a>
    <a href="https://forum.netbird.io">
      <img src="https://img.shields.io/badge/community%20forum-@netbird-red.svg?logo=discourse" alt="社区论坛"/>
    </a>
    <a href="https://gurubase.io/g/netbird">
      <img src="https://img.shields.io/badge/Gurubase-Ask%20NetBird%20Guru-006BFF" alt="Gurubase：向 NetBird Guru 提问"/>
    </a>
  </p>
</div>

<p align="center">
  <strong>
    前往 <a href="https://netbird.io/pricing">netbird.io</a> 开始使用 NetBird
    <br/>
    查看 <a href="https://docs.netbird.io/">文档</a>
    <br/>
    加入我们的 <a href="https://docs.netbird.io/discord-url">Discord 服务器</a> 或 <a href="https://forum.netbird.io">社区论坛</a>
  </strong>
  <br/>
  <br/>
  <strong>
    🚀 <a href="https://netbird.io/careers">我们正在招聘！加入我们：https://netbird.io/careers</a>
  </strong>
</p>

> ### 🤖 NetBird 智能体网络（Beta）
> 面向 AI 智能体的身份感知访问控制——通过加密的 NetBird 隧道，无需密钥即可访问 LLM API 和私有
> 资源。详见 [`agent-network/`](https://github.com/netbirdio/netbird/tree/main/agent-network/) 目录，或阅读
> **[netbird.ai](https://netbird.ai)** 上的文档。

**NetBird 将免配置的点对点私有网络与集中式访问控制系统整合在同一个平台中，让你可以轻松为组织或家庭创建安全的私有网络。**

**连接。** NetBird 会创建一个基于 WireGuard 的覆盖网络，通过加密隧道自动连接你的设备，免去开放端口、复杂防火墙规则、VPN 网关等烦琐配置。

**安全。** NetBird 通过精细的访问策略实现安全的远程访问，并允许你在一个统一的位置直观地管理这些策略。它可在任何基础设施上通用。

https://github.com/user-attachments/assets/10cec749-bb56-4ab3-97af-4e38850108d2

### 自托管 NetBird（视频）

[![观看视频](https://img.youtube.com/vi/bZAgpT6nzaQ/0.jpg)](https://youtu.be/bZAgpT6nzaQ)

### 主要功能

| 连接能力 | 管理 | 安全 | 自动化 | 支持平台 |
|---|---|---|---|---|
| ✓ [内核态 WireGuard](https://docs.netbird.io/about-netbird/why-wireguard-with-netbird) | ✓ [管理 Web 界面](https://github.com/netbirdio/dashboard) | ✓ [SSO 与 MFA 支持](https://docs.netbird.io/how-to/installation#running-net-bird-with-sso-login) | ✓ [公开 API](https://docs.netbird.io/api) | ✓ [Linux](https://docs.netbird.io/get-started/install/linux) |
| ✓ [点对点连接](https://docs.netbird.io/about-netbird/how-netbird-works) | ✓ 自动发现对等节点并完成配置 | ✓ [访问控制：组与规则](https://docs.netbird.io/how-to/manage-network-access) | ✓ [使用安装密钥批量配置设备](https://docs.netbird.io/how-to/register-machines-using-setup-keys) | ✓ [macOS](https://docs.netbird.io/get-started/install/macos) |
| ✓ 连接失败时回退到中继 | ✓ [IdP 集成](https://docs.netbird.io/selfhosted/identity-providers) | ✓ [活动日志](https://docs.netbird.io/how-to/audit-events-logging) | ✓ [自托管快速入门脚本](https://docs.netbird.io/selfhosted/selfhosted-quickstart) | ✓ [Windows](https://docs.netbird.io/get-started/install/windows) |
| ✓ [到外部网络的路由](https://docs.netbird.io/how-to/routing-traffic-to-private-networks) | ✓ [私有 DNS](https://docs.netbird.io/how-to/manage-dns-in-your-network) | ✓ [流量事件](https://docs.netbird.io/manage/activity/traffic-events-logging) | ✓ [通过 JWT 同步 IdP 用户组](https://docs.netbird.io/manage/team/idp-sync) | ✓ [Android](https://docs.netbird.io/get-started/install/android) |
| ✓ [基于域名的 DNS 路由](https://docs.netbird.io/manage/dns/dns-aliases-for-routed-networks) | ✓ [自定义 DNS 区域](https://docs.netbird.io/manage/dns/custom-zones) | ✓ [设备状态检查](https://docs.netbird.io/how-to/manage-posture-checks) | ✓ [Terraform Provider](https://registry.terraform.io/providers/netbirdio/netbird/latest) | ✓ [Android TV](https://docs.netbird.io/get-started/install/android-tv) |
| ✓ [出口节点](https://docs.netbird.io/manage/network-routes/use-cases/exit-nodes) | ✓ [多用户支持](https://docs.netbird.io/how-to/add-users-to-your-network) | ✓ 点对点加密 | ✓ [Ansible 集合](https://github.com/netbirdio/ansible-netbird) | ✓ [iOS](https://docs.netbird.io/get-started/install/ios) |
| ✓ [IPv6 双栈覆盖网络](https://docs.netbird.io/manage/settings/ipv6) | ✓ [多账户配置切换](https://docs.netbird.io/client/profiles) | ✓ [由集中访问策略管控的 SSH](https://docs.netbird.io/manage/peers/ssh) | | ✓ [Apple TV](https://docs.netbird.io/get-started/install/tvos) |
| ✓ [浏览器 SSH 与 RDP](https://docs.netbird.io/manage/peers/browser-client) | | ✓ [基于 Rosenpass 的抗量子能力](https://netbird.io/knowledge-hub/the-first-quantum-resistant-mesh-vpn) | | ✓ FreeBSD |
| ✓ [带自动 TLS 的反向代理](https://docs.netbird.io/manage/reverse-proxy) | | ✓ [定期重新认证](https://docs.netbird.io/how-to/enforce-periodic-user-authentication) | | ✓ [pfSense](https://docs.netbird.io/get-started/install/pfsense) |
| | | | | ✓ [OPNsense](https://docs.netbird.io/get-started/install/opnsense) |
| | | | | ✓ [MikroTik RouterOS](https://docs.netbird.io/use-cases/homelab/client-on-mikrotik-router) |
| | | | | ✓ [OpenWrt](https://docs.netbird.io/get-started/install/openwrt) |
| | | | | ✓ [Synology](https://docs.netbird.io/get-started/install/synology) |
| | | | | ✓ [TrueNAS](https://docs.netbird.io/get-started/install/truenas) |
| | | | | ✓ [Unraid](https://docs.netbird.io/get-started/install/unraid) |
| | | | | ✓ [Proxmox](https://docs.netbird.io/get-started/install/proxmox-ve) |
| | | | | ✓ [Raspberry Pi](https://docs.netbird.io/get-started/install/raspberrypi) |
| | | | | ✓ [无服务器环境](https://docs.netbird.io/how-to/netbird-on-faas) |
| | | | | ✓ [容器](https://docs.netbird.io/get-started/install/docker) |

### 使用 NetBird Cloud 快速开始

- 在 [https://app.netbird.io/install](https://app.netbird.io/install) 下载并安装 NetBird。
- 按照步骤使用 Google、Microsoft、GitHub 账号或邮箱地址注册。
- 打开 NetBird 的[管理界面](https://app.netbird.io/)查看。

### 使用自托管 NetBird 快速开始

这是试用自托管 NetBird 最快的方式。如果你已经拥有公网域名和一台虚拟机，大约 5 分钟就可以开始使用。对于使用不同 IdP 的安装方式，请遵循[自定义身份提供者的进阶指南](https://docs.netbird.io/selfhosted/selfhosted-guide#advanced-guide-with-a-custom-identity-provider)。

**基础设施要求：**
- 一台至少有 **1 核 CPU** 和 **2 GB** 内存的 Linux 虚拟机。
- 该虚拟机需要在 TCP **80**、**443** 端口和 UDP **3478** 端口上对公网开放。
- 一个指向该虚拟机的**公网域名**。

**软件要求：**
- 安装了 Compose 插件的 Docker（Compose v2 或更高版本）。参见 [Docker 安装指南](https://docs.docker.com/engine/install/)。

**步骤**
- 下载并运行安装脚本：
```bash
export NETBIRD_DOMAIN=netbird.example.com; curl -fsSL https://github.com/netbirdio/netbird/releases/latest/download/getting-started.sh | bash
```

### NetBird 内部机制简介

- 网络中的每台机器都运行 [NetBird 客户端](https://github.com/netbirdio/netbird/tree/main/client/)，由它管理 WireGuard。
- 每个客户端都连接到[管理服务](https://github.com/netbirdio/netbird/tree/main/management/)，该服务保存网络状态、管理对等节点 IP，并向客户端分发更新。
- 客户端使用 ICE（通过 [pion/ice](https://github.com/pion/ice)）发现可用于点对点连接的候选路径。
- 候选路径借助 [STUN](https://en.wikipedia.org/wiki/STUN) 服务器发现。
- 客户端通过[信令服务](https://github.com/netbirdio/netbird/tree/main/signal/)协商连接，交换包含候选路径的端到端加密消息。
- 当 NAT 穿透失败（例如移动运营商级 NAT）而无法建立直接的点对点连接时，系统会回退到[中继服务](https://github.com/netbirdio/netbird/tree/main/relay/)，并通过它建立安全的 WireGuard 隧道。

<p float="left" align="middle">
  <img src="https://docs.netbird.io/docs-static/img/about-netbird/high-level-dia.png" width="700" alt="NetBird 高层架构图"/>
</p>

有关细节，请参阅完整的[架构概览](https://docs.netbird.io/about-netbird/how-netbird-works#architecture)。

### 报告 Bug 与请求功能

NetBird 采用“讨论优先”的工作流程。Bug 报告和功能请求从[讨论区](https://github.com/netbirdio/netbird/discussions)开始，而不是作为 Issue 提出。

| 你想做什么 | 前往哪里 |
| --- | --- |
| 报告 Bug、回归问题或异常行为 | [问题分类（Issue Triage）](https://github.com/netbirdio/netbird/discussions/new?category=issue-triage) |
| 提出功能请求或分享想法 | [想法与功能请求](https://github.com/netbirdio/netbird/discussions/new?category=ideas-feature-requests) |
| 询问安装、配置或自托管相关问题 | [问答 / 支持](https://github.com/netbirdio/netbird/discussions/new?category=q-a-support) |
| 报告安全漏洞 | [安全策略](https://github.com/netbirdio/netbird/security/policy)，切勿发在公开讨论帖中 |

我们的团队和维护者会对讨论进行分类、追问细节、检查重复项并复现 Bug。经过验证的报告会被转为 Issue。这样 Issue 列表就能清晰地回答一个问题：团队正在做什么。

发帖前请先搜索已有的讨论和 Issue，包括已关闭的。如果已有类似内容，请在那里点赞并补充你的细节，而不要重复发帖。

提交 Bug 报告时，请提供 NetBird 版本、操作系统、部署类型（Cloud、自托管、Kubernetes 或 Docker）、复现步骤、预期与实际行为，以及（在适用时）调试包：

```shell
netbird version
netbird status -d -A
netbird debug for 1m -A -S -U
```

`-U` 会上传调试包并打印一个文件 key，你可以粘贴这个 key 而不必附加压缩包。`-A` 会对输出进行匿名化处理，这在公开讨论帖中很重要。它屏蔽了大多数可识别信息，但并非完全脱敏，因此发布前请先通读调试包内容。匿名化有两个级别：

| 级别 | 如何选择 | 屏蔽内容 |
| --- | --- | --- |
| `default` | `-A` / `--anonymize` | 公网 IP 地址、IPv6 ULA 地址、MAC 地址，以及除 `netbird.io`、`netbird.cloud`、`netbird.selfhosted`、`netbird.stage` 之外的域名。IPv4 私有地址、CGNAT 和链路本地地址段会保留 |
| `strict` | `--anonymize-level strict`（隐含 `-A`） | 上述内容，外加 IPv4 私有、CGNAT 和链路本地地址段，`netbird.cloud`、`netbird.selfhosted`、`netbird.stage` 前缀的对等节点名称，以及 WireGuard 公钥。`netbird.io` 下的标签会保留，因为它只托管基础设施 |

详情请参阅[收集调试包](https://docs.netbird.io/help/troubleshooting-client#debug-bundle)和 [CLI 参考文档](https://docs.netbird.io/get-started/cli#debug-for)。

完整工作流程见[如何使用 Discussions、Issues 和 Pull Requests](https://github.com/netbirdio/netbird/discussions/6075)，或阅读更简短的 [SUPPORT.md](https://github.com/netbirdio/netbird/blob/main/SUPPORT.md)。

### 参与贡献

欢迎贡献。请先阅读 [CONTRIBUTING.md](https://github.com/netbirdio/netbird/blob/main/CONTRIBUTING.md)。NetBird 采用“议题优先”的工作方式：任何改变行为的改动，都需要先有一个团队已达成一致的 Issue，然后你才能提交 Pull Request。

### 社区项目

- [NetBird 安装脚本](https://github.com/physk/netbird-installer)
- [netbird-tui](https://github.com/n0pashkov/netbird-tui) — 用于管理 NetBird 对等节点、路由和设置的终端 UI
- [caddy-netbird](https://github.com/lixmal/caddy-netbird) — 内嵌 NetBird 客户端的 Caddy 插件，可通过 NetBird 网络代理 HTTP 与 TCP/UDP 流量

**注意**：在开发过程中，`main` 分支可能处于*不稳定甚至不可用的状态*。稳定版本请参阅[发布版本](https://github.com/netbirdio/netbird/releases)。

### 支持致谢

2022 年 11 月，NetBird 加入了由德意志联邦共和国联邦教育与研究部赞助的 [StartUpSecure 计划](https://www.forschung-it-sicherheit-kommunikationssysteme.de/foerderung/bekanntmachungen/startup-secure)。NetBird 与 [CISPA 亥姆霍兹信息安全中心](https://cispa.de/en)携手，将安全最佳实践与简洁易用带入私有网络领域。

![CISPA_Logo_BLACK_EN_RZ_RGB (1)](https://user-images.githubusercontent.com/700848/203091324-c6d311a0-22b5-4b05-a288-91cbc6cdcc46.png)

### 鸣谢

我们建立在 [WireGuard®](https://www.wireguard.com/)、[Pion ICE](https://github.com/pion/ice) 和 [Rosenpass](https://rosenpass.eu) 等开源技术之上。我们非常感谢这些项目的工作，也希望你也能支持它们（例如点星或参与贡献）。

### 法律声明

本仓库采用 BSD-3-Clause 许可证，该许可证适用于仓库的所有部分，但 `management/`、`signal/` 和 `relay/` 目录除外。这些目录采用 GNU Affero General Public License v3.0（AGPLv3）许可证。详情见各目录内的相应 LICENSE 文件。

_WireGuard_ 和 _WireGuard_ 标志是 Jason A. Donenfeld 的[注册商标](https://www.wireguard.com/trademark-policy/)。
