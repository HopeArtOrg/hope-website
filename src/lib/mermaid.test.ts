import { describe, expect, it } from "vitest";

import { clampMermaidScale, shouldLoadMermaid } from "./mermaid";

describe("clampMermaidScale", () => {
  it("keeps scales inside the supported range", () => {
    expect(clampMermaidScale(0)).toBe(0.5);
    expect(clampMermaidScale(0.5)).toBe(0.5);
    expect(clampMermaidScale(1.5)).toBe(1.5);
    expect(clampMermaidScale(3)).toBe(3);
    expect(clampMermaidScale(4)).toBe(3);
  });
});

describe("shouldLoadMermaid", () => {
  it("skips mermaid when the page has no diagrams", () => {
    expect(shouldLoadMermaid(0, 0)).toBe(false);
  });

  it("loads mermaid when code blocks or rendered diagrams exist", () => {
    expect(shouldLoadMermaid(1, 0)).toBe(true);
    expect(shouldLoadMermaid(0, 1)).toBe(true);
  });
});
