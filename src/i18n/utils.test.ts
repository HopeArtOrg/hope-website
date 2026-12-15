import { describe, expect, it } from "vitest";

import { ui } from "./ui";
import { getLangFromUrl, getLocalePath, isLocale, useTranslations } from "./utils";

describe("isLocale", () => {
  it("accepts supported locales", () => {
    expect(isLocale("vn")).toBe(true);
    expect(isLocale("en")).toBe(true);
  });

  it("rejects unsupported or missing values", () => {
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(isLocale("toString")).toBe(false);
  });
});

describe("getLangFromUrl", () => {
  it("returns the default locale for the root path", () => {
    expect(getLangFromUrl(new URL("https://hope-art.app/"))).toBe("vn");
  });

  it("returns en for english routes", () => {
    expect(getLangFromUrl(new URL("https://hope-art.app/en/blog"))).toBe("en");
  });

  it("returns vn for explicit vn routes", () => {
    expect(getLangFromUrl(new URL("https://hope-art.app/vn/blog"))).toBe("vn");
  });

  it("returns the default locale for unknown prefixes", () => {
    expect(getLangFromUrl(new URL("https://hope-art.app/fr/blog"))).toBe("vn");
  });
});

describe("getLocalePath", () => {
  it("keeps default locale paths unprefixed", () => {
    expect(getLocalePath("vn", "/blog")).toBe("/blog");
  });

  it("normalizes missing leading slashes", () => {
    expect(getLocalePath("vn", "blog")).toBe("/blog");
  });

  it("prefixes non-default locale paths", () => {
    expect(getLocalePath("en", "/blog")).toBe("/en/blog");
    expect(getLocalePath("en", "blog")).toBe("/en/blog");
  });
});

describe("useTranslations", () => {
  it("returns translations for the selected locale", () => {
    expect(useTranslations("en")("blog.heading")).toBe("Blogs");
    expect(useTranslations("vn")("blog.heading")).toBe("Bài viết");
  });

  it("falls back to the default locale for empty translations", () => {
    const original = ui.en["blog.heading"];
    ui.en["blog.heading"] = "";

    try {
      expect(useTranslations("en")("blog.heading")).toBe(ui.vn["blog.heading"]);
    } finally {
      ui.en["blog.heading"] = original;
    }
  });
});
