import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import nimbus, {
  defineConfig as defineNimbusConfig,
} from "@cloudflare/nimbus-docs";
import {
  externalLinks,
  tableScroll,
  type HastPluginDefinition,
} from "@cloudflare/nimbus-docs/markdown";

/**
 * Strip redundant <h1> headings authored inside MDX bodies, since
 * DocsLayout.astro already renders the canonical <h1>{title}</h1> from frontmatter.
 */
function stripBodyH1(): HastPluginDefinition {
  return {
    name: "netbird:strip-body-h1",
    element: {
      filter: ["h1"],
      visit(_node, ctx) {
        ctx.removeNode(_node);
      },
    },
  };
}

const nimbusConfig = defineNimbusConfig({
  // 站点正式上线时改成真实域名（末尾不带斜杠）。
  site: "https://netbird.ndjp.net",
  title: "NetBird 中文文档",
  description: "NetBird 中文指南：无需配置的点对点私有网络与集中式访问控制。",
  locale: "zh-CN",
  github: "https://github.com/netbirdio/netbird",
  socialImageAlt: "NetBird 中文文档预览",
  // 按从入门到进阶的学习路径组织侧边栏分组顺序。
  sidebar: {
    items: [
      "introduction",
      { label: "快速开始", autogenerate: { directory: "get-started" }, icon: "ph:rocket-launch" },
      { label: "认识 NetBird", autogenerate: { directory: "about-netbird" }, icon: "ph:compass" },
      { label: "核心概念", autogenerate: { directory: "concepts" }, icon: "ph:lightbulb" },
      { label: "客户端指南", autogenerate: { directory: "client" }, icon: "ph:laptop" },
      { label: "管理与配置", autogenerate: { directory: "manage" }, icon: "ph:sliders-horizontal" },
      { label: "自托管部署", autogenerate: { directory: "selfhosted" }, icon: "ph:hard-drives" },
      { label: "使用场景", autogenerate: { directory: "use-cases" }, icon: "ph:sparkle" },
      { label: "智能体网络", autogenerate: { directory: "agent-network" }, icon: "ph:robot" },
      { label: "API 参考", autogenerate: { directory: "ipa" }, icon: "ph:code" },
      { label: "帮助与排障", autogenerate: { directory: "help" }, icon: "ph:lifebuoy" },
    ],
    defaultCollapsed: true,
  },
});

export default defineConfig({
  // nimbus:adapter
  output: "static",
  // Keep the retired exit node URL working: upstream redirects it to the Exit Nodes section.
  redirects: {
    "/use-cases/remote-access/exit-nodes": "/manage/exit-nodes",
  },
  // Tailwind v4 via its Vite plugin (the integration Astro recommends for
  // Tailwind v4 — replaces the PostCSS plugin, which doesn't build under
  // Astro 7's Vite 8 bundler).
  vite: {
    plugins: [tailwindcss()],
  },
  // Hover-prefetch link targets so full-page navigations feel instant without
  // a client-side router.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    nimbus(nimbusConfig, {
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
      },
      markdown: {
        hastPlugins: [
          tableScroll(),
          stripBodyH1(),
          externalLinks({ internalHosts: ["netbird.ndjp.net"], arrow: null }),
        ],
        features: { headingAttributes: true },
      },
    }),
  ],
});
