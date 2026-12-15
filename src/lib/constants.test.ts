import { afterEach, describe, expect, it, vi } from "vitest";

import { detectPlatform } from "./constants";

afterEach(() => {
  vi.unstubAllGlobals();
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
