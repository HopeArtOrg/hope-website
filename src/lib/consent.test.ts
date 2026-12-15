import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  CONSENT_DENIED,
  CONSENT_GRANTED,
  CONSENT_STORAGE_KEY,
  createGoatCounterConfig,
  getStoredConsent,
  parseConsent,
  readConsent,
  saveConsent,
  shouldLoadGoatCounter,
  writeConsent,
} from "./consent";

function createMemoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));

  return {
    getItem(key: string) {
      return data.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      data.set(key, value);
    },
  };
}

describe("parseConsent", () => {
  it("accepts granted and denied values", () => {
    expect(parseConsent("granted")).toBe(CONSENT_GRANTED);
    expect(parseConsent("denied")).toBe(CONSENT_DENIED);
  });

  it("rejects missing and unknown values", () => {
    expect(parseConsent(null)).toBeNull();
    expect(parseConsent(undefined)).toBeNull();
    expect(parseConsent("")).toBeNull();
    expect(parseConsent("yes")).toBeNull();
  });
});

describe("consent storage", () => {
  it("reads and writes the stored consent value", () => {
    const storage = createMemoryStorage();

    expect(readConsent(storage)).toBeNull();

    writeConsent(CONSENT_GRANTED, storage);

    expect(storage.getItem(CONSENT_STORAGE_KEY)).toBe(CONSENT_GRANTED);
    expect(readConsent(storage)).toBe(CONSENT_GRANTED);
  });

  it("ignores invalid stored values", () => {
    const storage = createMemoryStorage({ [CONSENT_STORAGE_KEY]: "maybe" });

    expect(readConsent(storage)).toBeNull();
  });

  it("handles storage failures without throwing", () => {
    const failingStorage = {
      getItem() {
        throw new Error("blocked");
      },
      setItem() {
        throw new Error("blocked");
      },
    };

    expect(readConsent(failingStorage)).toBeNull();
    expect(() => writeConsent(CONSENT_DENIED, failingStorage)).not.toThrow();
  });

  it("handles a throwing localStorage property accessor without throwing", () => {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, "localStorage");

    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      get() {
        throw new Error("storage blocked");
      },
    });

    try {
      expect(getStoredConsent()).toBeNull();
      expect(() => saveConsent(CONSENT_GRANTED)).not.toThrow();
    } finally {
      if (descriptor) {
        Object.defineProperty(globalThis, "localStorage", descriptor);
      } else {
        Reflect.deleteProperty(globalThis, "localStorage");
      }
    }
  });
});

describe("shouldLoadGoatCounter", () => {
  it("loads analytics only after granted consent", () => {
    expect(shouldLoadGoatCounter(CONSENT_GRANTED)).toBe(true);
    expect(shouldLoadGoatCounter(CONSENT_DENIED)).toBe(false);
    expect(shouldLoadGoatCounter(null)).toBe(false);
  });
});

describe("createGoatCounterConfig", () => {
  it("uses consent-safe settings and https endpoints", () => {
    const config = createGoatCounterConfig();

    expect(config.src).toBe("https://gc.zgo.at/count.js");
    expect(config.endpoint).toBe("https://noahtran.goatcounter.com/count");
    expect(config.settings).toMatchObject({ no_onload: true, no_events: true });
    expect(config.pageview).toMatchObject({ no_session: true });
  });
});

describe("analytics markup", () => {
  it("does not emit a GoatCounter script in the document head", () => {
    const head = readFileSync("src/components/templates/head.astro", "utf8");

    expect(head).not.toMatch(/goatcounter|gc\.zgo\.at/i);
  });

  it("renders the consent component in both layouts", () => {
    const baseLayout = readFileSync("src/layouts/base-layout.astro", "utf8");
    const blogLayout = readFileSync("src/layouts/blog-layout.astro", "utf8");

    expect(baseLayout).toMatch(/CookieConsent/);
    expect(blogLayout).toMatch(/CookieConsent/);
  });
});
