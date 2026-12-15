import { describe, expect, it } from "vitest";

import { clampMermaidScale } from "./mermaid";

describe("clampMermaidScale", () => {
  it("keeps scales inside the supported range", () => {
    expect(clampMermaidScale(0)).toBe(0.5);
    expect(clampMermaidScale(0.5)).toBe(0.5);
    expect(clampMermaidScale(1.5)).toBe(1.5);
    expect(clampMermaidScale(3)).toBe(3);
    expect(clampMermaidScale(4)).toBe(3);
  });
});
