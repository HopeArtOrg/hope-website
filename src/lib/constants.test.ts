import { afterEach, describe, expect, it, vi } from "vitest";

import { detectPlatform, LATEST_VERSION, platforms } from "./constants";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("release downloads", () => {
  it("targets the latest Hope:RE release", () => {
    expect(LATEST_VERSION).toBe("2.6.3");
  });

  it("links each platform to the matching v2.6.3 release asset", () => {
    expect(platforms.map((platform) => platform.href)).toEqual([
      "https://github.com/HopeArtOrg/hope-re/releases/download/v2.6.3/Hope-RE_2.6.3_x64-setup.exe",
      "https://github.com/HopeArtOrg/hope-re/releases/download/v2.6.3/Hope-RE_2.6.3_aarch64.dmg",
      "https://github.com/HopeArtOrg/hope-re/releases/download/v2.6.3/Hope-RE_2.6.3_amd64.AppImage",
      "https://github.com/HopeArtOrg/hope-re/releases/download/v2.6.3/Hope-RE_2.6.3_aarch64.AppImage",
    ]);
  });
});

describe("detectPlatform", () => {
  it("returns null when navigator is unavailable", () => {
    vi.stubGlobal("navigator", undefined);

    expect(detectPlatform()).toBeNull();
  });

  it("detects Windows", () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" });

    expect(detectPlatform()).toMatchObject({ name: "Windows", arch: "x64" });
  });

  it("detects macOS", () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" });

    expect(detectPlatform()).toMatchObject({ name: "macOS", arch: "aarch64" });
  });

  it("detects Linux x64", () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (X11; Linux x86_64)" });

    expect(detectPlatform()).toMatchObject({ name: "Linux", arch: "amd64" });
  });

  it("detects Linux arm64", () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (X11; Linux aarch64)" });

    expect(detectPlatform()).toMatchObject({ name: "Linux", arch: "aarch64" });
  });

  it("detects Linux arm", () => {
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (X11; Linux armv7l)" });

    expect(detectPlatform()).toMatchObject({ name: "Linux", arch: "aarch64" });
  });

  it("returns null for unknown platforms", () => {
    vi.stubGlobal("navigator", { userAgent: "UnknownOS/1.0" });

    expect(detectPlatform()).toBeNull();
  });
});
