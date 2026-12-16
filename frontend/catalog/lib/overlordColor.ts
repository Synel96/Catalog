import type { CSSProperties } from "react";

// Each overlord gets a colour of its own, picked from its name so it stays
// the same everywhere (avatar, post stripe, profile cover). `bg` is the
// swatch; `ink` is a dark tone that reads on it.
export const OVERLORD_COLORS = [
  { bg: "#ffb37a", ink: "#4a2408" }, // tangerine
  { bg: "#f5cf6b", ink: "#4a3a06" }, // mustard
  { bg: "#9fdcc1", ink: "#0f3d2c" }, // mint
  { bg: "#c9b8f2", ink: "#2d1f57" }, // lavender
  { bg: "#a9d4f5", ink: "#0e3352" }, // sky
  { bg: "#ff9a8f", ink: "#4d1510" }, // coral
  { bg: "#c4d9a0", ink: "#2d3d12" }, // sage
  { bg: "#d9b8a0", ink: "#3d2716" }, // mocha
] as const;

export function overlordColor(name: string) {
  let hash = 0;
  for (const char of name.trim().toLowerCase()) {
    hash = (hash * 31 + char.codePointAt(0)!) >>> 0;
  }
  return OVERLORD_COLORS[hash % OVERLORD_COLORS.length];
}

// CSS variables for an overlord's colour: --overlord and --overlord-ink.
export function overlordStyle(name: string): CSSProperties {
  const { bg, ink } = overlordColor(name);
  return { "--overlord": bg, "--overlord-ink": ink } as CSSProperties;
}
