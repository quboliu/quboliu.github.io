import type {
  Anchor,
  MarkmapNode,
  NodeContext,
  Point,
  Rect,
  Theme,
} from "@markmap/core";
import { treeLayout, twoSidedLayout } from "@markmap/render";
import {
  Markmap,
  combineGestures,
  panZoomGestures,
  pointerGestures,
  type Gestures,
} from "@markmap/view";

type LayoutMode = "tree" | "two-sided";

interface BranchPalette {
  stroke: string;
  fillStrong: string;
  borderStrong: string;
  fillSoft: string;
}

const LIGHT_PALETTE: readonly BranchPalette[] = [
  {
    stroke: "#2563eb", // vivid cobalt blue
    fillStrong: "#cfe2ff",
    borderStrong: "#8ab6fb",
    fillSoft: "#e6f0ff",
  },
  {
    stroke: "#10b981", // bright emerald
    fillStrong: "#c2f4de",
    borderStrong: "#5ee1b0",
    fillSoft: "#e0f9ee",
  },
  {
    stroke: "#f59e0b", // golden amber
    fillStrong: "#fde49c",
    borderStrong: "#f8c448",
    fillSoft: "#fef2cc",
  },
  {
    stroke: "#ef4444", // coral red
    fillStrong: "#fecaca",
    borderStrong: "#f89494",
    fillSoft: "#fee6e6",
  },
  {
    stroke: "#8b5cf6", // vivid violet
    fillStrong: "#ddd6fe",
    borderStrong: "#b9a6fc",
    fillSoft: "#ede8ff",
  },
  {
    stroke: "#06b6d4", // bright cyan
    fillStrong: "#baf0fa",
    borderStrong: "#5cdcf0",
    fillSoft: "#ddf8fc",
  },
];

const DARK_PALETTE: readonly BranchPalette[] = [
  {
    stroke: "#60a5fa", // bright sky blue
    fillStrong: "#113757",
    borderStrong: "#3b82f6",
    fillSoft: "#0b2c45",
  },
  {
    stroke: "#34d399", // luminous emerald
    fillStrong: "#0b403f",
    borderStrong: "#10b981",
    fillSoft: "#073235",
  },
  {
    stroke: "#fbbf24", // warm sun gold
    fillStrong: "#3f361c",
    borderStrong: "#d97706",
    fillSoft: "#2d281b",
  },
  {
    stroke: "#fb7185", // bright coral rose
    fillStrong: "#452134",
    borderStrong: "#f43f5e",
    fillSoft: "#331c2c",
  },
  {
    stroke: "#a78bfa", // luminous violet
    fillStrong: "#2d2857",
    borderStrong: "#8b5cf6",
    fillSoft: "#202045",
  },
  {
    stroke: "#22d3ee", // electric cyan
    fillStrong: "#093f52",
    borderStrong: "#06b6d4",
    fillSoft: "#063140",
  },
];

const FONT_FAMILY =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';
const CODE_FONT_FAMILY =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

const FOLD_RADIUS = 4.6;
const OUTGOING_OFFSET = 1;

function getColorScheme(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function strokeWidthForDepth(depth: number): number {
  if (depth <= 0) return 2.2;
  if (depth === 1) return 3.6;
  if (depth === 2) return 2.6;
  return 1.9;
}

function sCurve(from: Anchor, to: Anchor): string {
  const mx = (from.x + to.x) / 2;
  return `M${from.x},${from.y}C${mx},${from.y},${mx},${to.y},${to.x},${to.y}`;
}

/**
 * Editorial Ink theme tailored to the blog's light (#ffffff) and dark (#01242e)
 * palettes. Primary branches receive deterministic sequential colors with zero
 * hash collisions, root sits inside a restrained capsule, and sub-nodes use
 * crisp underlines with delicate fold dots.
 */
function createEditorialTheme(root: MarkmapNode): Theme {
  const branchOrder = new Map<string, number>();
  root.children.forEach((child, idx) => {
    branchOrder.set(child.id, idx % LIGHT_PALETTE.length);
  });

  const branchIdxOf = (path: readonly string[]): number => {
    const branchId = path[1];
    return branchId != null ? (branchOrder.get(branchId) ?? 0) : 0;
  };

  const colorOf = (path: readonly string[], depth: number): string => {
    if (depth === 0) return "var(--mm-root-stroke)";
    return `var(--mm-branch-${branchIdxOf(path)})`;
  };

  const buildPaletteTokens = (palette: readonly BranchPalette[]) => {
    const entries: [string, string][] = [];
    palette.forEach((item, idx) => {
      entries.push([`mm-branch-${idx}`, item.stroke]);
      entries.push([`mm-fill-strong-${idx}`, item.fillStrong]);
      entries.push([`mm-border-strong-${idx}`, item.borderStrong]);
      entries.push([`mm-fill-soft-${idx}`, item.fillSoft]);
    });
    return Object.fromEntries(entries);
  };

  const lightBranchTokens = buildPaletteTokens(LIGHT_PALETTE);
  const darkBranchTokens = buildPaletteTokens(DARK_PALETTE);

  return {
    name: "editorial-ink",
    tokens: {
      "mm-text": "#1e293b",
      "mm-bg": "#ffffff",
      "mm-toggle-bg": "#ffffff",
      "mm-root-bg": "#f1f5f9",
      "mm-root-stroke": "#334155",
      "mm-link": "#2563eb",
      "mm-code-bg": "rgba(15, 23, 42, 0.075)",
      "mm-code-text": "#1e293b",
      "mm-mark-bg": "#fff3c4",
      "mm-checkbox": "#4b5563",
      "mm-note-dot": "#8b95a1",
      "mm-syntax-keyword": "#cf222e",
      "mm-syntax-string": "#0a3069",
      "mm-syntax-comment": "#6e7781",
      "mm-syntax-number": "#0550ae",
      "mm-syntax-title": "#8250df",
      "mm-syntax-attr": "#116329",
      ...lightBranchTokens,
    },
    darkTokens: {
      "mm-text": "#eaf2f5",
      "mm-bg": "#01242e",
      "mm-toggle-bg": "#01242e",
      "mm-root-bg": "#0a3a4a",
      "mm-root-stroke": "#9ac4d6",
      "mm-link": "#8cc2dd",
      "mm-code-bg": "rgba(255, 255, 255, 0.11)",
      "mm-code-text": "#e2f3fa",
      "mm-mark-bg": "#594b1a",
      "mm-checkbox": "#9ab3be",
      "mm-note-dot": "#7da0ad",
      "mm-syntax-keyword": "#ff7b72",
      "mm-syntax-string": "#a5d6ff",
      "mm-syntax-comment": "#8b949e",
      "mm-syntax-number": "#79c0ff",
      "mm-syntax-title": "#d2a8ff",
      "mm-syntax-attr": "#7ee787",
      ...darkBranchTokens,
    },
    font: {
      family: FONT_FAMILY,
      size: 13.5,
      weight: 400,
      style: "normal",
      lineHeight: 20,
    },
    codeFontFamily: CODE_FONT_FAMILY,
    textFill: "var(--mm-text)",
    node: {
      padding: [6, 12, 6, 12],
      minHeight: 32,
      textAlign: (ctx: NodeContext) => (ctx.depth === 0 ? "center" : "start"),
      render(_node, box, ctx) {
        const color = colorOf(ctx.path, ctx.depth);
        if (ctx.depth === 0) {
          return [
            {
              kind: "rect",
              x: 0,
              y: 0,
              w: box.width,
              h: box.height,
              r: 9,
              fill: "var(--mm-root-bg)",
              stroke: color,
              strokeWidth: 2,
            },
          ];
        }

        const idx = branchIdxOf(ctx.path);
        const isPrimary = ctx.depth === 1;
        const block = {
          kind: "rect" as const,
          x: 0,
          y: 0,
          w: box.width,
          h: box.height,
          r: isPrimary ? 8 : 7,
          fill: isPrimary
            ? `var(--mm-fill-strong-${idx})`
            : `var(--mm-fill-soft-${idx})`,
          ...(isPrimary
            ? {
                stroke: `var(--mm-border-strong-${idx})`,
                strokeWidth: 1.4,
              }
            : {}),
        };

        if (!ctx.hasChildren) return [block];

        const cy = box.height / 2;
        const cx =
          ctx.direction === "left"
            ? -OUTGOING_OFFSET
            : box.width + OUTGOING_OFFSET;
        return [
          block,
          {
            kind: "rect" as const,
            x: cx - FOLD_RADIUS,
            y: cy - FOLD_RADIUS,
            w: FOLD_RADIUS * 2,
            h: FOLD_RADIUS * 2,
            r: FOLD_RADIUS,
            fill: ctx.folded ? color : "var(--mm-toggle-bg)",
            stroke: color,
            strokeWidth: 2,
          },
        ];
      },
      anchor(rect: Rect, side: Anchor["side"], ctx: NodeContext): Anchor {
        const y = rect.y + rect.height / 2;
        if (ctx.depth === 0) {
          if (side === "left") return { x: rect.x, y, side };
          if (side === "right") return { x: rect.x + rect.width, y, side };
        } else {
          const offset = side === ctx.direction ? OUTGOING_OFFSET : 0;
          if (side === "left") {
            return { x: rect.x - offset, y, side };
          }
          if (side === "right") {
            return { x: rect.x + rect.width + offset, y, side };
          }
        }
        const center: Point = {
          x: rect.x + rect.width / 2,
          y: side === "top" ? rect.y : rect.y + rect.height,
        };
        return { ...center, side };
      },
    },
    edge: {
      render(from, to, ctx) {
        return [
          {
            kind: "path",
            d: sCurve(from, to),
            stroke: colorOf(ctx.node.path, ctx.node.depth),
            strokeWidth: strokeWidthForDepth(ctx.node.depth),
          },
        ];
      },
    },
  };
}

/**
 * Prevent normal vertical wheel scrolling inside articles/modals from being
 * hijacked by d3-zoom. Wheel zoom activates on Ctrl/Cmd+wheel (including
 * trackpad pinch) or whenever the mindmap is in fullscreen mode.
 */
function createSafeGestures(isFullscreen: () => boolean): Gestures {
  const safePanZoom: Gestures = mm => {
    const stop = panZoomGestures(mm);
    mm.zoomBehavior.filter((event: Event) => {
      if (event.type === "wheel") {
        const wheel = event as WheelEvent;
        return (
          Boolean(mm.options.zoom) &&
          (wheel.ctrlKey || wheel.metaKey || isFullscreen())
        );
      }
      if (event.type === "dblclick") return false;
      const mouse = event as MouseEvent;
      return Boolean(mm.options.pan) && !mouse.ctrlKey && !(mouse.button ?? 0);
    });
    return stop;
  };

  /** Allow clicking a branch label (depth >= 1 with children) as well as its fold dot. */
  const labelClickToggle: Gestures = mm => {
    const el = mm.element;
    const onClick = (event: Event) => {
      if (event.defaultPrevented || !(event instanceof MouseEvent)) return;
      const target = mm.hitAt(...mm.layoutPoint(event.clientX, event.clientY));
      if (target?.kind !== "node") return;
      const item = mm.result?.layout.byId.get(target.nodeId);
      if (!item || item.depth === 0 || !item.node.children.length) return;
      if (event.ctrlKey || event.metaKey) {
        if (mm.foldedIds.has(target.nodeId)) mm.expandAll(target.nodeId);
        else mm.foldAll(target.nodeId);
      } else {
        mm.toggle(target.nodeId);
      }
    };
    const onHover = (event: Event) => {
      if (!(event instanceof PointerEvent) || event.buttons) return;
      const target = mm.hitAt(...mm.layoutPoint(event.clientX, event.clientY));
      if (target?.kind === "node") {
        const item = mm.result?.layout.byId.get(target.nodeId);
        if (item && item.depth > 0 && item.node.children.length > 0) {
          (el as HTMLElement).style.cursor = "pointer";
        }
      }
    };
    el.addEventListener("click", onClick);
    el.addEventListener("pointermove", onHover);
    return () => {
      el.removeEventListener("click", onClick);
      el.removeEventListener("pointermove", onHover);
    };
  };

  return combineGestures(safePanZoom, pointerGestures, labelClickToggle);
}

interface MindmapController {
  destroy: () => void;
  exitFullscreen: () => void;
  isFullscreen: () => boolean;
}

const activeControllers = new WeakMap<HTMLElement, MindmapController>();

function mountMindmap(container: HTMLElement): void {
  if (activeControllers.has(container)) return;

  const svg = container.querySelector<SVGSVGElement>(
    "[data-stack-mindmap-svg]"
  );
  const dataEl = container.querySelector<HTMLScriptElement>(
    "[data-stack-mindmap-data]"
  );
  if (!svg || !dataEl?.textContent) return;

  let root: MarkmapNode;
  try {
    root = JSON.parse(dataEl.textContent) as MarkmapNode;
  } catch {
    return;
  }

  const initialFold = Number.parseInt(container.dataset.foldLevel ?? "2", 10);
  const foldLevel = Number.isFinite(initialFold) ? initialFold : 2;
  const english = container.dataset.locale === "en";

  let layoutMode: LayoutMode =
    container.dataset.layout === "two-sided" ? "two-sided" : "tree";
  let fullscreen = false;
  let fitTimer: number | undefined;
  let lastWidth = 0;
  let lastHeight = 0;

  const theme = createEditorialTheme(root);
  const gestures = createSafeGestures(() => fullscreen);

  const buildOptions = () => ({
    theme,
    layout: layoutMode === "two-sided" ? twoSidedLayout : treeLayout,
    colorScheme: getColorScheme(),
    levelGap: 72,
    siblingGap: 12,
    wrapWidth: english ? 280 : 275,
    fitPadding: 28,
    fitMaxScale: 1.15,
    minScale: 0.25,
    maxScale: 2.6,
    foldLevel,
    duration: 280,
    gestures,
  });

  const mm = new Markmap(svg, buildOptions());
  mm.setTree(root);

  const scheduleFit = (delay = 0) => {
    if (fitTimer != null) window.clearTimeout(fitTimer);
    if (delay <= 0) {
      requestAnimationFrame(() => mm.fit());
    } else {
      fitTimer = window.setTimeout(() => {
        fitTimer = undefined;
        mm.fit();
      }, delay);
    }
  };

  scheduleFit(0);

  const treeBtn = container.querySelector<HTMLButtonElement>(
    '[data-mm-action="layout-tree"]'
  );
  const twoSidedBtn = container.querySelector<HTMLButtonElement>(
    '[data-mm-action="layout-two-sided"]'
  );
  const fullscreenBtn = container.querySelector<HTMLButtonElement>(
    '[data-mm-action="fullscreen"]'
  );
  const hintEl = container.querySelector<HTMLElement>("[data-mm-hint]");

  const syncButtons = () => {
    if (treeBtn) {
      treeBtn.setAttribute("aria-pressed", String(layoutMode === "tree"));
    }
    if (twoSidedBtn) {
      twoSidedBtn.setAttribute(
        "aria-pressed",
        String(layoutMode === "two-sided")
      );
    }
    if (fullscreenBtn) {
      fullscreenBtn.textContent = fullscreen
        ? english
          ? "Exit"
          : "退出全屏"
        : english
          ? "Fullscreen"
          : "全屏";
      fullscreenBtn.setAttribute("aria-pressed", String(fullscreen));
    }
  };

  const setFullscreen = (next: boolean) => {
    if (fullscreen === next) return;
    fullscreen = next;
    container.classList.toggle("is-fullscreen", fullscreen);
    document.documentElement.classList.toggle(
      "stack-mindmap-fullscreen",
      fullscreen
    );
    syncButtons();
    scheduleFit(40);
  };

  const abort = new AbortController();
  const { signal } = abort;

  const markInteracted = () => {
    if (hintEl && !hintEl.classList.contains("is-quiet")) {
      hintEl.classList.add("is-quiet");
    }
  };
  svg.addEventListener("pointerdown", markInteracted, {
    passive: true,
    signal,
  });

  container.addEventListener(
    "click",
    event => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest<HTMLButtonElement>("[data-mm-action]");
      if (!btn) return;

      markInteracted();
      const action = btn.dataset.mmAction;
      if (action === "layout-tree" || action === "layout-two-sided") {
        const nextLayout: LayoutMode =
          action === "layout-two-sided" ? "two-sided" : "tree";
        if (nextLayout !== layoutMode) {
          layoutMode = nextLayout;
          mm.setOptions(buildOptions());
          syncButtons();
          mm.fit();
        }
      } else if (action === "expand") {
        mm.expandAll();
        mm.fit();
      } else if (action === "fold") {
        mm.foldToLevel(foldLevel);
        mm.fit();
      } else if (action === "fit") {
        mm.fit();
      } else if (action === "zoom-in") {
        mm.zoomIn();
      } else if (action === "zoom-out") {
        mm.zoomOut();
      } else if (action === "fullscreen") {
        setFullscreen(!fullscreen);
      }
    },
    { signal }
  );

  // Escape exits fullscreen cleanly without closing an enclosing <dialog>.
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && fullscreen) {
      event.preventDefault();
      event.stopPropagation();
      setFullscreen(false);
    }
  };
  window.addEventListener("keydown", handleKeyDown, { capture: true, signal });

  const enclosingDialog = container.closest("dialog");
  if (enclosingDialog) {
    enclosingDialog.addEventListener(
      "cancel",
      event => {
        if (fullscreen) {
          event.preventDefault();
          setFullscreen(false);
        }
      },
      { signal }
    );
  }

  // Live theme sync when the user toggles light/dark mode.
  const themeObserver = new MutationObserver(() => {
    mm.setOptions(buildOptions());
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  // Refit cleanly when container width/height changes (e.g. modal open, resize, fullscreen).
  const resizeObserver = new ResizeObserver(entries => {
    const rect = entries[0]?.contentRect;
    if (!rect || !rect.width || !rect.height) return;
    if (
      Math.abs(rect.width - lastWidth) > 4 ||
      Math.abs(rect.height - lastHeight) > 4
    ) {
      lastWidth = rect.width;
      lastHeight = rect.height;
      scheduleFit(40);
    }
  });
  resizeObserver.observe(svg);

  syncButtons();

  activeControllers.set(container, {
    isFullscreen: () => fullscreen,
    exitFullscreen: () => setFullscreen(false),
    destroy: () => {
      if (fitTimer != null) window.clearTimeout(fitTimer);
      if (fullscreen) setFullscreen(false);
      abort.abort();
      themeObserver.disconnect();
      resizeObserver.disconnect();
      mm.destroy();
      activeControllers.delete(container);
    },
  });
}

export function hydrateStackMindmaps(root: ParentNode = document): void {
  const containers = root.querySelectorAll<HTMLElement>("[data-stack-mindmap]");
  containers.forEach(mountMindmap);
}

export function destroyStackMindmaps(root: ParentNode = document): void {
  const containers = root.querySelectorAll<HTMLElement>("[data-stack-mindmap]");
  containers.forEach(container => {
    activeControllers.get(container)?.destroy();
  });
}
