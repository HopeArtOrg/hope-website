export const GITHUB_STARS_CACHE_KEY = "hope-github-stars";
export const GITHUB_STARS_CACHE_TTL_MS = 6 * 60 * 60 * 1000;

export type StarStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

export type GitHubRepoStats = {
  stargazers_count?: number;
};

type StarCacheEntry = {
  count: number;
  fetchedAt: number;
};

type StarCacheCandidate = {
  count?: number;
  fetchedAt?: number;
};

function hasStarCount(
  data: GitHubRepoStats,
): data is GitHubRepoStats & { stargazers_count: number } {
  return (
    typeof data.stargazers_count === "number" &&
    Number.isInteger(data.stargazers_count) &&
    data.stargazers_count >= 0
  );
}

export function parseStarCount(data: GitHubRepoStats): number | null {
  if (!hasStarCount(data)) return null;

  return data.stargazers_count;
}

function isStarCacheEntry(value: StarCacheCandidate | null): value is StarCacheEntry {
  if (!value) return false;

  return (
    typeof value.count === "number" &&
    Number.isInteger(value.count) &&
    value.count >= 0 &&
    typeof value.fetchedAt === "number" &&
    Number.isFinite(value.fetchedAt) &&
    value.fetchedAt >= 0
  );
}

export function readStarCache(
  storage: StarStorage | null | undefined,
  now: number,
  ttlMs: number = GITHUB_STARS_CACHE_TTL_MS,
): number | null {
  if (!storage) return null;

  try {
    const raw = storage.getItem(GITHUB_STARS_CACHE_KEY);

    if (!raw) return null;

    const parsed = JSON.parse(raw);

    if (!isStarCacheEntry(parsed)) return null;

    const age = now - parsed.fetchedAt;

    if (age < 0 || age >= ttlMs) return null;

    return parsed.count;
  } catch {
    return null;
  }
}

export function writeStarCache(
  storage: StarStorage | null | undefined,
  count: number,
  now: number,
): void {
  if (!storage) return;

  try {
    const entry: StarCacheEntry = { count, fetchedAt: now };

    storage.setItem(GITHUB_STARS_CACHE_KEY, JSON.stringify(entry));
  } catch {
    return;
  }
}

export function getSessionStarStorage(): StarStorage | null {
  try {
    if (typeof sessionStorage === "undefined") return null;

    return sessionStorage;
  } catch {
    return null;
  }
}
