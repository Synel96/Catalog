import { describe, expect, it } from "vitest";
import { OVERLORD_COLORS, overlordColor, overlordStyle } from "./overlordColor";

describe("overlordColor", () => {
  it("gives the same overlord the same colour every time", () => {
    expect(overlordColor("Garfield")).toBe(overlordColor("Garfield"));
    expect(overlordColor(" garfield ")).toBe(overlordColor("Garfield"));
  });

  it("spreads the seed overlords over several colours", () => {
    const names = ["Garfield", "Crookshanks", "Luna", "Mirci", "Cirmi", "Snowball"];
    expect(new Set(names.map(overlordColor)).size).toBeGreaterThan(3);
  });

  it("exposes the colour as CSS variables", () => {
    const style = overlordStyle("Mirci") as Record<string, string>;
    expect(OVERLORD_COLORS.map((c) => c.bg)).toContain(style["--overlord"]);
    expect(style["--overlord-ink"]).toMatch(/^#/);
  });
});
