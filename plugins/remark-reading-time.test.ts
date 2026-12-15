import type { Root } from "mdast";

import { VFile } from "vfile";
import { describe, expect, it } from "vitest";

import { remarkReadingTime } from "./remark-reading-time";

function buildTree(text: string): Root {
  return {
    type: "root",
    children: [
      {
        type: "paragraph",
        children: [{ type: "text", value: text }],
      },
    ],
  };
}

describe("remarkReadingTime", () => {
  it("sets rounded reading time in astro frontmatter", () => {
    const file = new VFile({ data: { astro: { frontmatter: {} } } });
    const tree = buildTree("word ".repeat(500));

    remarkReadingTime()(tree, file);

    expect(file.data).toStrictEqual({
      astro: { frontmatter: { readingTimeInMin: 3 } },
    });
  });

  it("leaves files without astro frontmatter untouched", () => {
    const file = new VFile({ data: {} });
    const tree = buildTree("word ".repeat(400));

    expect(() => remarkReadingTime()(tree, file)).not.toThrow();
    expect(file.data).toStrictEqual({});
  });
});
