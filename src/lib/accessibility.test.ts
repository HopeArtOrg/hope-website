import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("reduced motion visibility", () => {
  it("reveals the demo carousel with autoAlpha instead of opacity only", () => {
    const source = readFileSync("src/components/landing/demo/demo-section.svelte", "utf8");

    expect(source).toMatch(/prefersReducedMotion\(\)[\s\S]*autoAlpha: 1/);
    expect(source).not.toMatch(
      /prefersReducedMotion\(\)[\s\S]*gsap\.set\(carouselWrapper,\s*\{\s*opacity: 1\s*\}/,
    );
  });
});

describe("consent focus management", () => {
  it("closes preferences on Escape and restores the previous focus target", () => {
    const source = readFileSync("src/components/consent/cookie-consent.svelte", "utf8");

    expect(source).toMatch(/event\.key === "Escape"/);
    expect(source).toMatch(/returnFocusEl/);
    expect(source).toMatch(/onkeydown=\{handleKeydown\}/);
  });
});

describe("footer external links", () => {
  it("gives the GitHub icon link a localized new-tab accessible name", () => {
    const source = readFileSync("src/components/footer/index.astro", "utf8");

    expect(source).toMatch(/footer\.githubLabel[\s\S]*?a11y\.opensInNewTab/);
    expect(source).not.toMatch(/aria-label=\{t\("footer\.githubLabel"\)\}/);
  });
});
