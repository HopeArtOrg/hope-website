import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_LAST_UPDATED,
  LEGAL_LAST_UPDATED_DISPLAY,
  LEGAL_REPO_URL,
  LEGAL_SITE_URL,
  LEGAL_TODOS,
  LEGAL_WEBSITE_REPO_URL,
} from "./legal";

const policyPages = [
  "src/pages/privacy.md",
  "src/pages/terms.md",
  "src/pages/cookie-policy.md",
  "src/pages/refund-policy.md",
  "src/pages/en/privacy.md",
  "src/pages/en/terms.md",
  "src/pages/en/cookie-policy.md",
  "src/pages/en/refund-policy.md",
];

function stripFrontmatter(content: string): string {
  return content.replace(/^---[\s\S]*?---\s*/, "");
}

describe("legal metadata", () => {
  it("exposes the audited date and contact details", () => {
    expect(LEGAL_LAST_UPDATED).toBe("2026-12-16");
    expect(LEGAL_LAST_UPDATED_DISPLAY).toEqual({
      vn: "16/12/2026",
      en: "December 16, 2026",
    });
    expect(LEGAL_CONTACT_EMAIL).toBe("trananhquan1009@gmail.com");
    expect(LEGAL_SITE_URL).toBe("https://hope-art.app");
    expect(LEGAL_REPO_URL).toBe("https://github.com/HopeArtOrg/hope-re");
    expect(LEGAL_WEBSITE_REPO_URL).toBe("https://github.com/HopeArtOrg/hope-website");
  });

  it("centralizes unverified legal, business, privacy and copyright items", () => {
    const markers = LEGAL_TODOS.map((todo) => todo.marker);

    expect(markers).toContain(
      "TODO(BUSINESS): Add verified legal business name, registered address, and tax or registration details if required.",
    );
    expect(markers).toContain(
      "TODO(LEGAL): Confirm governing law, jurisdiction, age threshold, data retention, and any required disclosures for the target jurisdictions.",
    );
    expect(markers.some((marker) => marker.startsWith("TODO(COPYRIGHT):"))).toBe(true);
    expect(
      markers.some(
        (marker) =>
          marker.startsWith("TODO(PRIVACY):") &&
          marker.includes("individual page-view collection remains disabled"),
      ),
    ).toBe(true);
  });
});

describe("reading layout frontmatter", () => {
  it("renders markdown titles and dates from frontmatter", () => {
    const layout = readFileSync("src/layouts/reading-layout.astro", "utf8");

    expect(layout).toMatch(/frontmatter\?\.title/);
    expect(layout).toMatch(/frontmatter\?\.publishDate/);
  });

  it("preserves ISO datetime attributes for blog post dates", () => {
    const layout = readFileSync("src/layouts/reading-layout.astro", "utf8");
    const blogPostPage = readFileSync("src/components/blogs/blog-post-page.astro", "utf8");

    expect(layout).toMatch(/pubDateIso/);
    expect(blogPostPage).toMatch(/pubDateIso/);
  });
});

describe("legal policy accuracy", () => {
  const analyticsPages = [
    "src/pages/privacy.md",
    "src/pages/cookie-policy.md",
    "src/pages/en/privacy.md",
    "src/pages/en/cookie-policy.md",
  ];

  for (const path of analyticsPages) {
    it(`${path} qualifies account-side GoatCounter settings and mentions skipgc`, () => {
      const content = readFileSync(path, "utf8");

      expect(content).toMatch(/TODO\(PRIVACY\)/);
      expect(content).toContain("skipgc");
      expect(content).not.toMatch(/we do not enable individual page-view collection/i);
      expect(content).not.toContain("không bật thu thập từng lượt xem");
    });
  }

  for (const path of ["src/pages/terms.md", "src/pages/en/terms.md"]) {
    it(`${path} qualifies governing law with an inline TODO(LEGAL) note`, () => {
      const content = readFileSync(path, "utf8");
      const governingSection = content.split("## 10.")[1]?.split("## 11.")[0] ?? "";

      expect(governingSection).toMatch(/TODO\(LEGAL\)/);
    });
  }
});

describe("legal policy pages", () => {
  for (const path of policyPages) {
    it(`${path} contains current contact details and no duplicate h1`, () => {
      const content = readFileSync(path, "utf8");
      const isEnglish = path.includes("/en/");

      expect(content).toContain(
        isEnglish ? LEGAL_LAST_UPDATED_DISPLAY.en : LEGAL_LAST_UPDATED_DISPLAY.vn,
      );
      expect(content).toContain(LEGAL_CONTACT_EMAIL);
      expect(content).toContain(LEGAL_SITE_URL);
      expect(content).toContain(LEGAL_REPO_URL);
      expect(content).toContain(LEGAL_WEBSITE_REPO_URL);
      expect(stripFrontmatter(content)).not.toMatch(/^# /m);
    });
  }

  for (const locale of ["vn", "en"]) {
    it(`${locale} policy pages include every open TODO marker`, () => {
      const prefix = locale === "en" ? "src/pages/en/" : "src/pages/";

      const combined = ["privacy", "terms", "cookie-policy", "refund-policy"]
        .map((slug) => readFileSync(`${prefix}${slug}.md`, "utf8"))
        .join("\n");

      for (const todo of LEGAL_TODOS) {
        expect(combined).toContain(todo.marker);
      }
    });
  }
});
