import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import en from "./en.json";
import { ui } from "./ui";
import vn from "./vn.json";

function isString(value: string | Record<string, string>): value is string {
  return typeof value === "string";
}

function collectStringValues(value: Record<string, string | Record<string, string>>): string[] {
  const values: string[] = [];

  for (const entry of Object.values(value)) {
    if (isString(entry)) {
      values.push(entry);
    } else {
      values.push(...collectStringValues(entry));
    }
  }

  return values;
}

describe("translations", () => {
  it("keeps en and vn keys in parity", () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.vn).sort());
  });

  it("uses direct UTF-8 Vietnamese characters", () => {
    const raw = readFileSync("src/i18n/vn.json", "utf8");

    expect(raw).not.toMatch(/\\u[0-9a-fA-F]{4}/);
  });

  it("provides localized demo image alt text", () => {
    for (const index of [1, 2, 3, 4, 5, 6]) {
      const key = `demo.imageAlt${index}`;

      expect(ui.en[key]).toBeTruthy();
      expect(ui.vn[key]).toBeTruthy();
    }
  });

  it("provides consent, footer legal and accessibility copy", () => {
    const requiredKeys = [
      "consent.bannerHeading",
      "consent.bannerText",
      "consent.accept",
      "consent.reject",
      "consent.preferencesHeading",
      "footer.cookiePolicy",
      "footer.refundPolicy",
      "footer.cookiePreferences",
      "a11y.opensInNewTab",
      "nav.menuOpen",
      "nav.menuClose",
      "nav.navigationLabel",
      "language.label",
      "theme.toggle",
      "theme.label",
    ];

    for (const key of requiredKeys) {
      expect(ui.en[key]).toBeTruthy();
      expect(ui.vn[key]).toBeTruthy();
    }
  });

  it("removes unsupported absolute claims from core marketing copy", () => {
    const enCopy = collectStringValues(en).join(" ").toLowerCase();
    const vnCopy = collectStringValues(vn).join(" ").toLowerCase();

    expect(enCopy).not.toContain("indestructible");
    expect(enCopy).not.toContain("100% invisible");
    expect(enCopy).not.toContain("neutralizes");
    expect(vnCopy).not.toContain("không thể bị phá hủy");
  });
});
