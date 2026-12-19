/**
 * Single source of truth for all Stacks Markmap mind maps across the entire site.
 *
 * Individual books store ONLY pure semantic Markdown (`mindmap.md` / `mindmap_en.md`)
 * with zero inline styles or layout overrides. Updating any value in this file
 * (palette, stroke width, corner radius, spacing, default layout, fold depth)
 * updates all 170+ book detail pages and in-place modals simultaneously.
 */

export type MindmapLayoutMode = "tree" | "two-sided";

export interface MindmapBranchPalette {
  stroke: string;
  fillStrong: string;
  borderStrong: string;
  fillSoft: string;
}

export const STACK_MINDMAP_TEMPLATE = {
  layout: {
    defaultMode: "tree" as MindmapLayoutMode,
    defaultFoldLevel: 2,
    levelGap: 72,
    siblingGap: 12,
    wrapWidth: {
      zh: 275,
      en: 280,
    },
    fitPadding: 28,
    fitMaxScale: 1.15,
    minScale: 0.25,
    maxScale: 2.6,
    duration: 280,
  },
  geometry: {
    branchStrokeWidth: 3.8,
    rootBorderWidth: 2,
    primaryBorderWidth: 1.4,
    foldRadius: 5,
    foldStrokeWidth: 2.2,
    outgoingOffset: 1,
    cornerRadius: {
      root: 3,
      primary: 3,
      sub: 2.5,
    },
    nodePadding: [6, 12, 6, 12] as [number, number, number, number],
    nodeMinHeight: 32,
  },
  typography: {
    fontFamily:
      '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    codeFontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
    fontSize: 13.5,
    lineHeight: 20,
  },
  light: {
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
    },
    palette: [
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
    ] as readonly MindmapBranchPalette[],
  },
  dark: {
    tokens: {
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
    },
    palette: [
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
    ] as readonly MindmapBranchPalette[],
  },
} as const;
