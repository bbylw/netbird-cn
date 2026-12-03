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

/* ---------- Header: sticky shadow + reading progress ---------- */

function initHeader() {
	const header = document.querySelector<HTMLElement>("[data-header]");
	const bar = document.querySelector<HTMLElement>("[data-progress]");
	if (!header) return;

	// The bar itself is a scroll-driven animation when the browser supports
	// one (see landing.css); this listener only appears as the fallback and
	// still owns the header's stuck state either way.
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
	// Keep the disclosure honest when the pointer goes elsewhere.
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
		button.addEventListener("click", async () => {
			const value = button.dataset.copy ?? "";
			if (!value) return;
			const ok = await writeClipboard(value);
			if (!ok) return;
			button.dataset.copied = "true";
			button.setAttribute("aria-label", "已复制");
			window.setTimeout(() => {
				delete button.dataset.copied;
				button.setAttribute("aria-label", original);
			}, 1600);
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

	const select = (mode: string) => {
		panel.dataset.route = mode;
		buttons.forEach((button) => {
			button.setAttribute("aria-pressed", String(button.dataset.routeToggle === mode));
		});
		if (notes.direct) notes.direct.hidden = mode !== "direct";
		if (notes.relay) notes.relay.hidden = mode !== "relay";
	};

	buttons.forEach((button) => {
		button.addEventListener("click", () => select(button.dataset.routeToggle ?? "direct"));
	});
}

/* ---------- Quick start tabs ---------- */

function initSteps() {
	const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-step]"));
	const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
	if (!buttons.length || !panels.length) return;

	const label = document.querySelector<HTMLElement>("[data-term-label]");
	const copy = document.querySelector<HTMLButtonElement>("[data-term-copy]");

	const select = (id: string) => {
		buttons.forEach((button) => {
			const active = button.dataset.step === id;
			button.setAttribute("aria-selected", String(active));
			button.tabIndex = active ? 0 : -1;
		});
		panels.forEach((panel) => {
			panel.hidden = panel.dataset.panel !== id;
		});
		const activeButton = buttons.find((button) => button.dataset.step === id);
		if (label && activeButton?.dataset.tab) label.textContent = activeButton.dataset.tab;
		const activePanel = panels.find((panel) => panel.dataset.panel === id);
		if (copy && activePanel?.dataset.command) copy.dataset.copy = activePanel.dataset.command;
	};

	buttons.forEach((button, index) => {
		button.addEventListener("click", () => select(button.dataset.step ?? "install"));
		button.addEventListener("keydown", (event) => {
			const { key } = event;
			if (key === "Home" || key === "End") {
				event.preventDefault();
				const next = buttons[key === "Home" ? 0 : buttons.length - 1];
				next.focus();
				select(next.dataset.step ?? "install");
				return;
			}
			if (key !== "ArrowDown" && key !== "ArrowUp") return;
			event.preventDefault();
			const next = buttons[(index + (key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length];
			next.focus();
			select(next.dataset.step ?? "install");
		});
	});
}

/* ---------- Platform marquee: pause control ---------- */

function initMarquee() {
	const button = document.querySelector<HTMLButtonElement>("[data-marquee-toggle]");
	const root = button?.closest<HTMLElement>("[data-marquee-root]");
	if (!button || !root) return;

	const label = button.querySelector<HTMLElement>("[data-mq-label]");

	// The label carries the state ("暂停/继续"), so the button stays a plain
	// button instead of a pressed toggle — setting both would announce a
	// pressed "继续滚动".
	const setPaused = (paused: boolean) => {
		root.toggleAttribute("data-marquee-paused", paused);
		button.toggleAttribute("data-paused", paused);
		if (label) label.textContent = paused ? "继续滚动" : "暂停滚动";
	};

	button.addEventListener("click", () => {
		setPaused(!root.hasAttribute("data-marquee-paused"));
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
	for (const init of [initHeader, initMenu, initTheme, initCopy, initRouteToggle, initSteps, initMarquee, initReveal]) {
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
