import { describe, expect, it } from "vitest";

import { clampMermaidScale, createCachedLoader, shouldLoadMermaid } from "./mermaid";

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

describe("createCachedLoader", () => {
  it("reuses a successful load", async () => {
    let calls = 0;

    const load = createCachedLoader(async () => {
      calls += 1;

      return "loaded";
    });

    expect(await load()).toBe("loaded");
    expect(await load()).toBe("loaded");
    expect(calls).toBe(1);
  });

  it("clears a rejected load so a later attempt can retry", async () => {
    let calls = 0;

    const load = createCachedLoader(async () => {
      calls += 1;

      if (calls === 1) throw new Error("network down");

      return "recovered";
    });

    await expect(load()).rejects.toThrow();
    await expect(load()).resolves.toBe("recovered");
    expect(calls).toBe(2);
  });

  it("shares an in-flight load between concurrent callers", async () => {
    let calls = 0;
    let resolveLoad: (value: string) => void = () => {};

    const load = createCachedLoader(
      () =>
        new Promise<string>((resolve) => {
          calls += 1;
          resolveLoad = resolve;
        }),
    );

    const first = load();
    const second = load();

    resolveLoad("shared");

    expect(await Promise.all([first, second])).toEqual(["shared", "shared"]);
    expect(calls).toBe(1);
  });
});
