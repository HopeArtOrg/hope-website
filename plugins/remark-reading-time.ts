import type { Root } from "mdast";
import type { VFile } from "vfile";

import { toString } from "mdast-util-to-string";
import readingTime from "reading-time";

type AstroFrontmatter = {
  readingTimeInMin?: number;
};

function hasAstroFrontmatter(
  value: unknown,
): value is { astro: { frontmatter: AstroFrontmatter } } {
  if (typeof value !== "object" || value === null) return false;

  if (!("astro" in value)) return false;

  const astro = value.astro;

  if (typeof astro !== "object" || astro === null) return false;

  if (!("frontmatter" in astro)) return false;

  const frontmatter = astro.frontmatter;

  return typeof frontmatter === "object" && frontmatter !== null;
}

export function remarkReadingTime() {
  return (tree: Root, { data }: VFile) => {
    const raw = toString(tree);
    const readingMins = Math.round(readingTime(raw).minutes);

    if (hasAstroFrontmatter(data)) {
      data.astro.frontmatter.readingTimeInMin = readingMins;
    }
  };
}
