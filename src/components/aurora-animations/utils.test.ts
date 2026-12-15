import { describe, expect, it } from "vitest";

import type { AuroraConfig } from "./utils";

import { buildThresholds, computeAuroraGrid } from "./utils";

function createConfig(): AuroraConfig {
  return {
    gridStep: 4,
    noiseScale: 0.05,
    thresholds: buildThresholds(2, -1, 1, 0, 1, 0, 1),
    mouse: { radiusSq: 36, strength: 0.5 },
  };
}

describe("buildThresholds", () => {
  it("builds ordered threshold values across the requested range", () => {
    const thresholds = buildThresholds(5, -1, 1, 0, 1, 0, 2);

    expect(Array.from(thresholds.values)).toEqual([-1, -0.5, 0, 0.5, 1]);
    expect(thresholds.values).toHaveLength(5);
    expect(thresholds.opacities).toHaveLength(5);
    expect(thresholds.widths).toHaveLength(5);
  });

  it("keeps random opacities and widths inside their ranges", () => {
    const thresholds = buildThresholds(8, -1, 1, 0.2, 0.8, 1, 3);

    for (const opacity of thresholds.opacities) {
      expect(opacity).toBeGreaterThanOrEqual(0.2);
      expect(opacity).toBeLessThanOrEqual(0.8);
    }

    for (const width of thresholds.widths) {
      expect(width).toBeGreaterThanOrEqual(1);
      expect(width).toBeLessThanOrEqual(3);
    }
  });

  it("handles a single threshold at the range midpoint", () => {
    const thresholds = buildThresholds(1, 0, 10, 0, 1, 0, 1);

    expect(thresholds.values[0]).toBe(5);
  });
});

describe("computeAuroraGrid", () => {
  it("fills a finite deterministic grid", () => {
    const config = createConfig();
    const first = new Float64Array(9);
    const second = new Float64Array(9);

    computeAuroraGrid(first, 3, 3, 4, 1.5, config);
    computeAuroraGrid(second, 3, 3, 4, 1.5, config);

    expect(Array.from(first)).toEqual(Array.from(second));
    expect(Array.from(first).every(Number.isFinite)).toBe(true);
  });

  it("limits mouse influence to the configured strength inside the radius", () => {
    const config = createConfig();
    const baseline = new Float64Array(9);
    const affected = new Float64Array(9);
    const outside = new Float64Array(9);

    computeAuroraGrid(baseline, 3, 3, 4, 1.5, config);
    computeAuroraGrid(affected, 3, 3, 4, 1.5, config, { x: 4, y: 4, s: 1 });
    computeAuroraGrid(outside, 3, 3, 4, 1.5, config, { x: 100, y: 100, s: 1 });

    const differences = Array.from(affected, (value, index) => value - baseline[index]);

    expect(differences.every((difference) => difference >= 0 && difference <= 0.5)).toBe(true);
    expect(differences.some((difference) => difference > 0)).toBe(true);
    expect(Array.from(outside)).toEqual(Array.from(baseline));
  });
});
