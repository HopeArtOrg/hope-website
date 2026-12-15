import { describe, expect, it } from "vitest";

import {
  GITHUB_STARS_CACHE_KEY,
  GITHUB_STARS_CACHE_TTL_MS,
  parseStarCount,
  readStarCache,
  writeStarCache,
} from "./github-stars";

type MemoryStorage = {
  value: string | null;
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
};

function createStorage(initial: string | null = null): MemoryStorage {
  const storage: MemoryStorage = {
    value: initial,
    getItem: (key) => (key === GITHUB_STARS_CACHE_KEY ? storage.value : null),
    setItem: (key, value) => {
      if (key === GITHUB_STARS_CACHE_KEY) storage.value = value;
    },
  };

  return storage;
}

describe("parseStarCount", () => {
  it("accepts non-negative integer star counts", () => {
    expect(parseStarCount({ stargazers_count: 0 })).toBe(0);
    expect(parseStarCount({ stargazers_count: 1234 })).toBe(1234);
  });

  it("rejects missing or invalid star counts", () => {
    expect(parseStarCount({})).toBeNull();
    expect(parseStarCount({ stargazers_count: -1 })).toBeNull();
    expect(parseStarCount({ stargazers_count: 1.5 })).toBeNull();
  });
});

describe("star cache", () => {
  it("reads a fresh cached count", () => {
    const storage = createStorage();
    const now = 1_000_000;

    writeStarCache(storage, 4321, now);

    expect(readStarCache(storage, now + 1_000)).toBe(4321);
  });

  it("expires entries after the configured ttl", () => {
    const storage = createStorage();
    const now = 1_000_000;

    writeStarCache(storage, 4321, now);

    expect(readStarCache(storage, now + GITHUB_STARS_CACHE_TTL_MS - 1)).toBe(4321);
    expect(readStarCache(storage, now + GITHUB_STARS_CACHE_TTL_MS)).toBeNull();
  });

  it("rejects entries with future timestamps or corrupt json", () => {
    const now = 1_000_000;

    expect(readStarCache(createStorage('{"count":12,"fetchedAt":1000001}'), now)).toBeNull();
    expect(readStarCache(createStorage("not-json"), now)).toBeNull();
    expect(readStarCache(createStorage('{"count":"12","fetchedAt":1000000}'), now)).toBeNull();
  });

  it("degrades safely when storage is unavailable or throws", () => {
    const throwingStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };

    expect(readStarCache(null, 1000)).toBeNull();
    expect(readStarCache(throwingStorage, 1000)).toBeNull();
    expect(() => writeStarCache(throwingStorage, 10, 1000)).not.toThrow();
  });
});
