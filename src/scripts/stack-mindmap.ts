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
import {
  STACK_MINDMAP_TEMPLATE,
  type MindmapBranchPalette,
  type MindmapLayoutMode,
} from "@/data/mindmapTemplate";

const T = STACK_MINDMAP_TEMPLATE;

function getColorScheme(): "light" | "dark" {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function sCurve(from: Anchor, to: Anchor): string {
  const mx = (from.x + to.x) / 2;
  return `M${from.x},${from.y}C${mx},${from.y},${mx},${to.y},${to.x},${to.y}`;
}

function buildPaletteTokens(
  palette: readonly MindmapBranchPalette[]
): Record<string, string> {
  const entries: [string, string][] = [];
  palette.forEach((item, idx) => {
    entries.push([`mm-branch-${idx}`, item.stroke]);
    entries.push([`mm-fill-strong-${idx}`, item.fillStrong]);
    entries.push([`mm-border-strong-${idx}`, item.borderStrong]);
    entries.push([`mm-fill-soft-${idx}`, item.fillSoft]);
  });
  return Object.fromEntries(entries);
}

/**
 * Shared rainbow rectangular-bar theme driven entirely by `STACK_MINDMAP_TEMPLATE`.
 * Primary branches get deterministic sequential rainbow hues with zero hash collisions;
 * labels sit inside tinted rectangular bars connected at their vertical center endpoints.
 */
function createStackMindmapTheme(root: MarkmapNode): Theme {
  const paletteLength = T.light.palette.length;
  const branchOrder = new Map<string, number>();
  root.children.forEach((child, idx) => {
    branchOrder.set(child.id, idx % paletteLength);
  });

  const branchIdxOf = (path: readonly string[]): number => {
    const branchId = path[1];
    return branchId != null ? (branchOrder.get(branchId) ?? 0) : 0;
  };

  const colorOf = (path: readonly string[], depth: number): string => {
    if (depth === 0) return "var(--mm-root-stroke)";
    return `var(--mm-branch-${branchIdxOf(path)})`;
  };

  const {
    branchStrokeWidth,
    rootBorderWidth,
    primaryBorderWidth,
    foldRadius,
    foldStrokeWidth,
    outgoingOffset,
    cornerRadius,
    nodePadding,
    nodeMinHeight,
  } = T.geometry;

  return {
    name: "stack-rainbow-bars",
    tokens: {
      ...T.light.tokens,
      ...buildPaletteTokens(T.light.palette),
    },
    darkTokens: {
      ...T.dark.tokens,
      ...buildPaletteTokens(T.dark.palette),
    },
    font: {
      family: T.typography.fontFamily,
      size: T.typography.fontSize,
      weight: 400,
      style: "normal",
      lineHeight: T.typography.lineHeight,
    },
    codeFontFamily: T.typography.codeFontFamily,
    textFill: "var(--mm-text)",
    node: {
      padding: nodePadding,
      minHeight: nodeMinHeight,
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
              r: cornerRadius.root,
              fill: "var(--mm-root-bg)",
              stroke: color,
              strokeWidth: rootBorderWidth,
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
          r: isPrimary ? cornerRadius.primary : cornerRadius.sub,
          fill: isPrimary
            ? `var(--mm-fill-strong-${idx})`
            : `var(--mm-fill-soft-${idx})`,
          ...(isPrimary
            ? {
                stroke: `var(--mm-border-strong-${idx})`,
                strokeWidth: primaryBorderWidth,
              }
            : {}),
        };

        if (!ctx.hasChildren) return [block];

        const cy = box.height / 2;
        const cx =
          ctx.direction === "left"
            ? -outgoingOffset
            : box.width + outgoingOffset;
        return [
          block,
          {
            kind: "rect" as const,
            x: cx - foldRadius,
            y: cy - foldRadius,
            w: foldRadius * 2,
            h: foldRadius * 2,
            r: foldRadius,
            fill: ctx.folded ? color : "var(--mm-toggle-bg)",
            stroke: color,
            strokeWidth: foldStrokeWidth,
          },
        ];
      },
      anchor(rect: Rect, side: Anchor["side"], ctx: NodeContext): Anchor {
        const y = rect.y + rect.height / 2;
        if (ctx.depth === 0) {
          if (side === "left") return { x: rect.x, y, side };
          if (side === "right") return { x: rect.x + rect.width, y, side };
        } else {
          const offset = side === ctx.direction ? outgoingOffset : 0;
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
            strokeWidth: branchStrokeWidth,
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

  const initialFold = Number.parseInt(
    container.dataset.foldLevel ?? String(T.layout.defaultFoldLevel),
    10
  );
  const foldLevel = Number.isFinite(initialFold)
    ? initialFold
    : T.layout.defaultFoldLevel;
  const english = container.dataset.locale === "en";

  let layoutMode: MindmapLayoutMode =
    container.dataset.layout === "two-sided"
      ? "two-sided"
      : container.dataset.layout === "tree"
        ? "tree"
        : T.layout.defaultMode;
  let fullscreen = false;
  let fitTimer: number | undefined;
  let lastWidth = 0;
  let lastHeight = 0;

  const theme = createStackMindmapTheme(root);
  const gestures = createSafeGestures(() => fullscreen);

  const buildOptions = () => ({
    theme,
    layout: layoutMode === "two-sided" ? twoSidedLayout : treeLayout,
    colorScheme: getColorScheme(),
    levelGap: T.layout.levelGap,
    siblingGap: T.layout.siblingGap,
    wrapWidth: english ? T.layout.wrapWidth.en : T.layout.wrapWidth.zh,
    fitPadding: T.layout.fitPadding,
    fitMaxScale: T.layout.fitMaxScale,
    minScale: T.layout.minScale,
    maxScale: T.layout.maxScale,
    foldLevel,
    duration: T.layout.duration,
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
        const nextLayout: MindmapLayoutMode =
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
