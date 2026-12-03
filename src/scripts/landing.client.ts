export {};

/**
 * Landing page behavior. Small, dependency-free, and every block is
 * independently guarded so one failure never leaves the page blank.
 */

declare global {
	interface Window {
		__nbApplyTheme?: (mode?: "light" | "dark") => void;
		__lpReady?: boolean;
	}
}

const root = document.documentElement;

/* ---------- Header: sticky shadow + reading progress + scroll-spy ---------- */

function initHeader() {
	const header = document.querySelector<HTMLElement>("[data-header]");
	const bar = document.querySelector<HTMLElement>("[data-progress]");
	if (!header) return;

	const barNeedsJs = bar !== null && !CSS.supports("animation-timeline", "scroll()");

	let ticking = false;
	const update = () => {
		ticking = false;
		const y = window.scrollY;
		header.classList.toggle("is-stuck", y > 6);
		if (bar && barNeedsJs) {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
			bar.style.transform = `scaleX(${ratio})`;
		}
	};
	const onScroll = () => {
		if (ticking) return;
		ticking = true;
		requestAnimationFrame(update);
	};
	window.addEventListener("scroll", onScroll, { passive: true });
	window.addEventListener("resize", onScroll, { passive: true });
	update();
}

function initScrollSpy() {
	const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
	if (!links.length || !("IntersectionObserver" in window)) return;

	const map = new Map<string, HTMLAnchorElement>();
	links.forEach((link) => {
		const id = link.dataset.navLink;
		if (id) map.set(id, link);
	});

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				const id = entry.target.id;
				links.forEach((l) => {
					const active = l.dataset.navLink === id;
					l.classList.toggle("is-active", active);
					if (active) l.setAttribute("aria-current", "location");
					else l.removeAttribute("aria-current");
				});
			});
		},
		{ rootMargin: "-35% 0px -55% 0px", threshold: 0 },
	);

	map.forEach((_, id) => {
		const el = document.getElementById(id);
		if (el) observer.observe(el);
	});
}

/* ---------- Mobile menu ---------- */

function initMenu() {
	const button = document.querySelector<HTMLButtonElement>("[data-lp-menu-btn]");
	const panel = document.querySelector<HTMLElement>("[data-menu-panel]");
	if (!button || !panel) return;

	const setOpen = (open: boolean) => {
		button.setAttribute("aria-expanded", String(open));
		button.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
		panel.dataset.open = String(open);
	};

	button.addEventListener("click", () => {
		setOpen(button.getAttribute("aria-expanded") !== "true");
	});
	panel.querySelectorAll("a").forEach((link) => {
		link.addEventListener("click", () => setOpen(false));
	});
	document.addEventListener("pointerdown", (event) => {
		if (button.getAttribute("aria-expanded") !== "true") return;
		const target = event.target as Node;
		if (panel.contains(target) || button.contains(target)) return;
		setOpen(false);
	});
	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") setOpen(false);
	});
	window.addEventListener("resize", () => {
		if (window.innerWidth > 900) setOpen(false);
	});
}

/* ---------- Theme ---------- */

function initTheme() {
	const buttons = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
	if (!buttons.length) return;

	const sync = () => {
		const dark = root.getAttribute("data-mode") === "dark";
		buttons.forEach((button) => button.setAttribute("aria-pressed", String(dark)));
	};

	buttons.forEach((button) => {
		button.addEventListener("click", () => {
			const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
			try {
				localStorage.setItem("ui-mode", next);
				window.__nbApplyTheme?.();
			} catch {
				window.__nbApplyTheme?.(next);
			}
			sync();
		});
	});

	sync();
}

/* ---------- Copy buttons ---------- */

async function writeClipboard(text: string): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		const area = document.createElement("textarea");
		area.value = text;
		area.setAttribute("readonly", "");
		area.style.position = "fixed";
		area.style.opacity = "0";
		document.body.appendChild(area);
		area.select();
		let ok = false;
		try {
			ok = document.execCommand("copy");
		} catch {
			ok = false;
		}
		area.remove();
		return ok;
	}
}

function initCopy() {
	document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
		const original = button.getAttribute("aria-label") ?? "复制命令";
		const labelEl = button.querySelector<HTMLElement>("[data-copy-label]");
		const originalLabel = labelEl?.textContent ?? "";

		button.addEventListener("click", async () => {
			const value = button.dataset.copy ?? "";
			if (!value) return;
			const ok = await writeClipboard(value);
			if (!ok) return;
			button.dataset.copied = "true";
			button.setAttribute("aria-label", "已复制");
			if (labelEl) labelEl.textContent = "已复制";
			window.setTimeout(() => {
				delete button.dataset.copied;
				button.setAttribute("aria-label", original);
				if (labelEl) labelEl.textContent = originalLabel;
			}, 1600);
		});
	});
}

/* ---------- Hero Live Mesh Workbench ---------- */

interface HeroPeer {
	name: string;
	label: string;
	ip: string;
	lat: string;
}

interface HeroScenario {
	net: string;
	lats: [string, string, string];
	peers: [HeroPeer, HeroPeer, HeroPeer, HeroPeer];
}

const HERO_SCENARIOS: Record<string, HeroScenario> = {
	homelab: {
		net: "homelab-mesh",
		lats: ["4 ms", "18 ms", "32 ms"],
		peers: [
			{ name: "macbook-pro", label: "笔记本", ip: "100.84.12.34", lat: "18 ms" },
			{ name: "iphone-16", label: "手机", ip: "100.84.12.51", lat: "24 ms" },
			{ name: "nas-home", label: "家庭 NAS", ip: "100.84.20.7", lat: "4 ms" },
			{ name: "vps-fra", label: "云端 VPS", ip: "100.84.31.9", lat: "32 ms" },
		],
	},
	prod: {
		net: "prod-eu-ap",
		lats: ["11 ms", "29 ms", "41 ms"],
		peers: [
			{ name: "dev-laptop", label: "开发机", ip: "100.88.1.14", lat: "11 ms" },
			{ name: "k8s-tokyo", label: "东京集群", ip: "100.88.4.8", lat: "29 ms" },
			{ name: "db-frankfurt", label: "法兰克福库", ip: "100.88.9.22", lat: "41 ms" },
			{ name: "bastion-aws", label: "AWS 节点", ip: "100.88.12.3", lat: "19 ms" },
		],
	},
	remote: {
		net: "corp-zero-trust",
		lats: ["8 ms", "15 ms", "27 ms"],
		peers: [
			{ name: "workstation", label: "办公终端", ip: "100.92.2.18", lat: "8 ms" },
			{ name: "office-gw", label: "内网网关", ip: "100.92.8.1", lat: "15 ms" },
			{ name: "gitlab-int", label: "代码仓库", ip: "100.92.14.9", lat: "12 ms" },
			{ name: "ci-runner", label: "构建集群", ip: "100.92.14.42", lat: "27 ms" },
		],
	},
};

function initHeroWorkbench() {
	const rootEl = document.querySelector<HTMLElement>("[data-hero-workbench]");
	if (!rootEl) return;

	const tabs = Array.from(rootEl.querySelectorAll<HTMLButtonElement>("[data-topo-tab]"));
	const netEl = rootEl.querySelector<HTMLElement>("[data-topo-net]");
	const nodes = Array.from(rootEl.querySelectorAll<SVGGElement>("[data-topo-node]"));
	const links = Array.from(rootEl.querySelectorAll<SVGPathElement>("[data-topo-link]"));
	const peerBtns = Array.from(rootEl.querySelectorAll<HTMLButtonElement>("[data-topo-peer]"));
	const labelEls = Array.from(rootEl.querySelectorAll<SVGTextElement>("[data-topo-label]"));
	const latEls = Array.from(rootEl.querySelectorAll<SVGTextElement>("[data-topo-lat]"));

	const inspName = rootEl.querySelector<HTMLElement>("[data-insp-name]");
	const inspIp = rootEl.querySelector<HTMLElement>("[data-insp-ip]");
	const inspRtt = rootEl.querySelector<HTMLElement>("[data-insp-rtt]");

	let currentScenario = "homelab";
	let selectedIndex = 0;

	const renderSelection = () => {
		const scenario = HERO_SCENARIOS[currentScenario] ?? HERO_SCENARIOS.homelab;
		const peer = scenario.peers[selectedIndex] ?? scenario.peers[0];

		nodes.forEach((node, idx) => {
			const active = idx === selectedIndex;
			node.classList.toggle("is-selected", active);
			node.setAttribute("aria-pressed", String(active));
		});

		peerBtns.forEach((btn, idx) => {
			const active = idx === selectedIndex;
			btn.classList.toggle("is-selected", active);
			btn.setAttribute("aria-pressed", String(active));
		});

		links.forEach((link) => {
			const pair = (link.dataset.topoLink ?? "").split("-");
			const connected = pair.includes(String(selectedIndex));
			link.classList.toggle("is-active", connected);
		});

		if (inspName) inspName.textContent = peer.name;
		if (inspIp) inspIp.textContent = peer.ip;
		if (inspRtt) inspRtt.textContent = peer.lat;
	};

	const renderScenario = (key: string) => {
		currentScenario = key;
		const scenario = HERO_SCENARIOS[key] ?? HERO_SCENARIOS.homelab;

		tabs.forEach((tab) => {
			tab.setAttribute("aria-selected", String(tab.dataset.topoTab === key));
		});

		if (netEl) netEl.textContent = scenario.net;

		scenario.peers.forEach((peer, idx) => {
			const labelEl = labelEls[idx];
			if (labelEl) labelEl.textContent = peer.label;
			const nodeEl = nodes[idx];
			if (nodeEl) nodeEl.setAttribute("aria-label", `选择节点 ${peer.name}`);

			const btn = peerBtns[idx];
			if (btn) {
				const nameNode = btn.querySelector<HTMLElement>("[data-peer-name]");
				const ipNode = btn.querySelector<HTMLElement>("[data-peer-ip]");
				const latNode = btn.querySelector<HTMLElement>("[data-peer-lat]");
				if (nameNode) nameNode.textContent = peer.name;
				if (ipNode) ipNode.textContent = peer.ip;
				if (latNode) latNode.textContent = peer.lat;
			}
		});

		latEls.forEach((el, idx) => {
			if (scenario.lats[idx]) el.textContent = scenario.lats[idx];
		});

		renderSelection();
	};

	tabs.forEach((tab) => {
		tab.addEventListener("click", () => {
			renderScenario(tab.dataset.topoTab ?? "homelab");
		});
	});

	nodes.forEach((node) => {
		const idx = Number(node.dataset.topoNode ?? 0);
		node.addEventListener("click", () => {
			selectedIndex = idx;
			renderSelection();
		});
		node.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				selectedIndex = idx;
				renderSelection();
			}
		});
	});

	peerBtns.forEach((btn) => {
		const idx = Number(btn.dataset.topoPeer ?? 0);
		btn.addEventListener("click", () => {
			selectedIndex = idx;
			renderSelection();
		});
	});
}

/* ---------- Card Spotlight Sheen ---------- */

function initSpotlight() {
	if (
		window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
		window.matchMedia("(pointer: coarse)").matches
	) {
		return;
	}

	document.querySelectorAll<HTMLElement>(".lp-spotlight").forEach((card) => {
		card.addEventListener("pointermove", (event) => {
			const rect = card.getBoundingClientRect();
			const x = event.clientX - rect.left;
			const y = event.clientY - rect.top;
			card.style.setProperty("--mx", `${x}px`);
			card.style.setProperty("--my", `${y}px`);
		});
	});
}

/* ---------- Feature: direct / relay toggle ---------- */

function initRouteToggle() {
	const panel = document.querySelector<HTMLElement>("[data-route]");
	const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-route-toggle]"));
	if (!panel || !buttons.length) return;

	const notes = {
		direct: document.querySelector<HTMLElement>("[data-note-direct]"),
		relay: document.querySelector<HTMLElement>("[data-note-relay]"),
	};
	const metrics = {
		direct: document.querySelector<HTMLElement>("[data-route-metric-direct]"),
		relay: document.querySelector<HTMLElement>("[data-route-metric-relay]"),
	};

	const select = (mode: string) => {
		panel.dataset.route = mode;
		buttons.forEach((button) => {
			button.setAttribute("aria-pressed", String(button.dataset.routeToggle === mode));
		});
		if (notes.direct) notes.direct.hidden = mode !== "direct";
		if (notes.relay) notes.relay.hidden = mode !== "relay";
		if (metrics.direct) metrics.direct.hidden = mode !== "direct";
		if (metrics.relay) metrics.relay.hidden = mode !== "relay";
	};

	buttons.forEach((button) => {
		button.addEventListener("click", () => select(button.dataset.routeToggle ?? "direct"));
	});
}

/* ---------- Feature: Zero-Trust Policy Simulator ---------- */

interface PolicyScenario {
	actor: string;
	verdicts: [boolean, boolean, boolean];
	summary: string;
}

const POLICY_SCENARIOS: Record<string, PolicyScenario> = {
	engineers: {
		actor: "engineers",
		verdicts: [true, true, false],
		summary: "当前策略（研发团队）：允许访问生产库与 K8s API，禁止直连跳板机",
	},
	contractors: {
		actor: "contractors",
		verdicts: [false, false, false],
		summary: "当前策略（外包成员）：默认拒绝全部生产核心资源，仅可访问受限测试环境",
	},
	"on-call": {
		actor: "on-call",
		verdicts: [true, true, true],
		summary: "当前策略（值班运维）：应急窗口已授权访问生产库、K8s API 与跳板机",
	},
};

function initPolicySim() {
	const group = document.querySelector<HTMLElement>("[data-policy-sim]");
	if (!group) return;

	const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>("[data-policy-role]"));
	const rows = Array.from(document.querySelectorAll<HTMLElement>("[data-policy-row]"));
	const summaryEl = document.querySelector<HTMLElement>("[data-policy-summary]");

	const applyRole = (role: string) => {
		const data = POLICY_SCENARIOS[role] ?? POLICY_SCENARIOS.engineers;

		buttons.forEach((btn) => {
			btn.setAttribute("aria-pressed", String(btn.dataset.policyRole === role));
		});

		rows.forEach((row, idx) => {
			const actorEl = row.querySelector<HTMLElement>("[data-policy-actor]");
			const verdictEl = row.querySelector<HTMLElement>("[data-policy-verdict]");
			const allow = Boolean(data.verdicts[idx]);
			if (actorEl) actorEl.textContent = data.actor;
			if (verdictEl) {
				verdictEl.textContent = allow ? "允许" : "拒绝";
				verdictEl.classList.toggle("lp-verdict--allow", allow);
				verdictEl.classList.toggle("lp-verdict--deny", !allow);
			}
		});

		if (summaryEl) summaryEl.textContent = data.summary;
	};

	buttons.forEach((btn) => {
		btn.addEventListener("click", () => applyRole(btn.dataset.policyRole ?? "engineers"));
	});
}

/* ---------- Feature: Code Tabs (REST API / Terraform) ---------- */

const CODE_SNIPPETS: Record<string, string> = {
	api: `curl https://api.netbird.io/api/peers \\\n  -H "Authorization: Token $NB_TOKEN"`,
	tf: `resource "netbird_policy" "db" {\n  name    = "allow-prod-db"\n  enabled = true\n}`,
};

function initCodeTabs() {
	const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-code-tab]"));
	const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-code-panel]"));
	const copyBtn = document.querySelector<HTMLButtonElement>("[data-code-copy]");
	if (!tabs.length || !panels.length) return;

	const select = (lang: string) => {
		tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.codeTab === lang)));
		panels.forEach((p) => {
			p.hidden = p.dataset.codePanel !== lang;
		});
		if (copyBtn && CODE_SNIPPETS[lang]) {
			copyBtn.dataset.copy = CODE_SNIPPETS[lang];
		}
	};

	tabs.forEach((t) => {
		t.addEventListener("click", () => select(t.dataset.codeTab ?? "api"));
	});
}

/* ---------- Quick start tabs + Multi-OS switcher ---------- */

const OS_COMMANDS: Record<string, { tab: string; cmd: string }> = {
	unix: {
		tab: "安装 · install.sh",
		cmd: "curl -fsSL https://pkgs.netbird.io/install.sh | sh",
	},
	windows: {
		tab: "安装 · winget",
		cmd: "winget install NetBird.NetBird",
	},
	docker: {
		tab: "安装 · docker",
		cmd: "docker run --rm -d --cap-add=NET_ADMIN -e NB_SETUP_KEY=$KEY netbirdio/netbird:latest",
	},
};

function initSteps() {
	const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-step]"));
	const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
	if (!buttons.length || !panels.length) return;

	const label = document.querySelector<HTMLElement>("[data-term-label]");
	const copy = document.querySelector<HTMLButtonElement>("[data-term-copy]");
	const osGroup = document.querySelector<HTMLElement>("[data-os-group]");
	const osTabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-os-tab]"));
	const osPanels = Array.from(document.querySelectorAll<HTMLElement>("[data-os-panel]"));

	let currentStep = "install";
	let currentOs = "unix";

	const syncHeader = () => {
		const isInstall = currentStep === "install";
		if (osGroup) osGroup.hidden = !isInstall;

		if (isInstall) {
			const osInfo = OS_COMMANDS[currentOs] ?? OS_COMMANDS.unix;
			if (label) label.textContent = osInfo.tab;
			if (copy) copy.dataset.copy = osInfo.cmd;
		} else {
			const activeButton = buttons.find((b) => b.dataset.step === currentStep);
			const activePanel = panels.find((p) => p.dataset.panel === currentStep);
			if (label && activeButton?.dataset.tab) label.textContent = activeButton.dataset.tab;
			if (copy && activePanel?.dataset.command) copy.dataset.copy = activePanel.dataset.command;
		}
	};

	const selectStep = (id: string) => {
		currentStep = id;
		buttons.forEach((button) => {
			const active = button.dataset.step === id;
			button.setAttribute("aria-selected", String(active));
			button.tabIndex = active ? 0 : -1;
		});
		panels.forEach((panel) => {
			panel.hidden = panel.dataset.panel !== id;
		});
		syncHeader();
	};

	const selectOs = (os: string) => {
		currentOs = os;
		osTabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.osTab === os)));
		osPanels.forEach((p) => {
			p.hidden = p.dataset.osPanel !== os;
		});
		syncHeader();
	};

	buttons.forEach((button, index) => {
		button.addEventListener("click", () => selectStep(button.dataset.step ?? "install"));
		button.addEventListener("keydown", (event) => {
			const { key } = event;
			if (key === "Home" || key === "End") {
				event.preventDefault();
				const next = buttons[key === "Home" ? 0 : buttons.length - 1];
				next.focus();
				selectStep(next.dataset.step ?? "install");
				return;
			}
			if (key !== "ArrowDown" && key !== "ArrowUp") return;
			event.preventDefault();
			const next = buttons[(index + (key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length];
			next.focus();
			selectStep(next.dataset.step ?? "install");
		});
	});

	osTabs.forEach((t) => {
		t.addEventListener("click", () => selectOs(t.dataset.osTab ?? "unix"));
	});
}

/* ---------- Architecture Interactive Blueprint ---------- */

const ARCH_NOTES: Record<string, string> = {
	all: "控制面与数据面完全解耦：业务流量直达对等节点，不经过管理服务器。",
	management: "管理服务仅下发策略、DNS 与公钥，从不转发业务流量；离线时已有直连不受影响。",
	signal: "信令服务仅在建连握手阶段协助交换 ICE / STUN 候选，不存储也不触碰业务数据。",
	relay: "中继服务仅在对称 NAT 阻断直连时兜底转发 WireGuard 密文包，私钥始终留在本地设备。",
	client: "客户端在各设备内核管理 WireGuard 接口与本地防火墙策略，端到端加密点对点直达。",
};

function initArchitecture() {
	const card = document.querySelector<HTMLElement>("[data-arch-root]");
	if (!card) return;

	const resetBtn = card.querySelector<HTMLButtonElement>("[data-arch-reset]");
	const noteEl = card.querySelector<HTMLElement>("[data-arch-note]");
	const listItems = Array.from(document.querySelectorAll<HTMLButtonElement>(".lp-arch-item[data-arch-part]"));
	const svgBoxes = Array.from(card.querySelectorAll<SVGGElement>(".arch-box[data-arch-part]"));

	let activePart: string | null = null;

	const applyPart = (part: string | null) => {
		activePart = part;
		if (part) {
			card.setAttribute("data-active-part", part);
			if (resetBtn) resetBtn.hidden = false;
			if (noteEl && ARCH_NOTES[part]) noteEl.textContent = ARCH_NOTES[part];
		} else {
			card.removeAttribute("data-active-part");
			if (resetBtn) resetBtn.hidden = true;
			if (noteEl) noteEl.textContent = ARCH_NOTES.all;
		}

		listItems.forEach((btn) => {
			const isActive = part !== null && btn.dataset.archPart === part;
			btn.classList.toggle("is-active", isActive);
			btn.setAttribute("aria-pressed", String(isActive));
		});
	};

	const togglePart = (part: string) => {
		applyPart(activePart === part ? null : part);
	};

	listItems.forEach((btn) => {
		btn.addEventListener("click", () => togglePart(btn.dataset.archPart ?? "management"));
	});

	svgBoxes.forEach((box) => {
		const part = box.dataset.archPart ?? "management";
		box.addEventListener("click", () => togglePart(part));
		box.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				togglePart(part);
			}
		});
	});

	resetBtn?.addEventListener("click", () => applyPart(null));
}

/* ---------- Platform marquee: pause control ---------- */

function initMarquee() {
	const button = document.querySelector<HTMLButtonElement>("[data-marquee-toggle]");
	const mqRoot = button?.closest<HTMLElement>("[data-marquee-root]");
	if (!button || !mqRoot) return;

	const label = button.querySelector<HTMLElement>("[data-mq-label]");

	const setPaused = (paused: boolean) => {
		mqRoot.toggleAttribute("data-marquee-paused", paused);
		button.toggleAttribute("data-paused", paused);
		if (label) label.textContent = paused ? "继续滚动" : "暂停滚动";
	};

	button.addEventListener("click", () => {
		setPaused(!mqRoot.hasAttribute("data-marquee-paused"));
	});
}

/* ---------- Reveal on scroll ---------- */

function initReveal() {
	const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
	if (!items.length) {
		window.__lpReady = true;
		return;
	}

	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (reduced || !("IntersectionObserver" in window)) {
		items.forEach((item) => item.classList.add("is-in"));
		window.__lpReady = true;
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add("is-in");
				observer.unobserve(entry.target);
			});
		},
		{ rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
	);

	items.forEach((item) => observer.observe(item));
	window.__lpReady = true;
}

function boot() {
	for (const init of [
		initHeader,
		initScrollSpy,
		initMenu,
		initTheme,
		initCopy,
		initHeroWorkbench,
		initSpotlight,
		initRouteToggle,
		initPolicySim,
		initCodeTabs,
		initSteps,
		initArchitecture,
		initMarquee,
		initReveal,
	]) {
		try {
			init();
		} catch (error) {
			console.error(error);
		}
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
	boot();
}
