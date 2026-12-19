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

const LIGHT_BRANCH_COLORS = [
  "#2563eb", // vivid cobalt blue
  "#10b981", // bright emerald
  "#f59e0b", // golden amber
  "#ef4444", // coral red
  "#8b5cf6", // vivid violet
  "#06b6d4", // bright cyan
] as const;

const DARK_BRANCH_COLORS = [
  "#60a5fa", // bright sky blue
  "#34d399", // luminous emerald
  "#fbbf24", // warm sun gold
  "#fb7185", // bright coral rose
  "#a78bfa", // luminous violet
  "#22d3ee", // electric cyan
] as const;

const FONT_FAMILY =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';
const CODE_FONT_FAMILY =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

const FOLD_RADIUS = 4.6;
const OUTGOING_OFFSET = 2;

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

function alignFor(
  direction: NodeContext["direction"]
): "start" | "end" | "center" {
  if (direction === "left") return "end";
  if (direction === "right") return "start";
  return "center";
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
    branchOrder.set(child.id, idx % LIGHT_BRANCH_COLORS.length);
  });

  const colorOf = (path: readonly string[], depth: number): string => {
    if (depth === 0) return "var(--mm-root-stroke)";
    const branchId = path[1];
    const index = branchId != null ? (branchOrder.get(branchId) ?? 0) : 0;
    return `var(--mm-branch-${index})`;
  };

  const lightBranchTokens = Object.fromEntries(
    LIGHT_BRANCH_COLORS.map((color, idx) => [`mm-branch-${idx}`, color])
  );
  const darkBranchTokens = Object.fromEntries(
    DARK_BRANCH_COLORS.map((color, idx) => [`mm-branch-${idx}`, color])
  );

  return {
    name: "editorial-ink",
    tokens: {
      "mm-text": "#2a2e33",
      "mm-bg": "#ffffff",
      "mm-toggle-bg": "#ffffff",
      "mm-root-bg": "#f5f7fa",
      "mm-root-stroke": "#2d3b4a",
      "mm-link": "#3273dc",
      "mm-code-bg": "#f1f4f7",
      "mm-code-text": "#2d4054",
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
      "mm-text": "#e0eaee",
      "mm-bg": "#01242e",
      "mm-toggle-bg": "#01242e",
      "mm-root-bg": "#063240",
      "mm-root-stroke": "#9ac4d6",
      "mm-link": "#8cc2dd",
      "mm-code-bg": "#083442",
      "mm-code-text": "#bce0ee",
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
      padding: [4, 9, 4, 9],
      minHeight: 28,
      textAlign: (ctx: NodeContext) =>
        ctx.depth === 0 ? "center" : alignFor(ctx.direction),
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
              r: 7,
              fill: "var(--mm-root-bg)",
              stroke: color,
              strokeWidth: 1.8,
            },
          ];
        }

        // Endpoint-label style: text sits at the tip of the incoming branch curve
        // with no underline beneath it; collapsible parents display a colored dot
        // at their outgoing endpoint where child branches radiate out.
        if (!ctx.hasChildren) return [];

        const cy = box.height / 2;
        const cx =
          ctx.direction === "left"
            ? -OUTGOING_OFFSET
            : box.width + OUTGOING_OFFSET;
        return [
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
