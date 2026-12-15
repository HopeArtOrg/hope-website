import { describe, expect, it } from "vitest";

import { groupPostsByYear } from "./blog";

type Post = {
  id: string;
  data: { publishDate: Date };
};

function createPost(id: string, year: number): Post {
  return { id, data: { publishDate: new Date(year, 0, 1) } };
}

function ids(posts: Post[]): string[] {
  return posts.map((post) => post.id);
}

describe("groupPostsByYear", () => {
  it("returns an empty list for no posts", () => {
    expect(groupPostsByYear([])).toEqual([]);
  });

  it("groups posts by year in descending order", () => {
    const posts = [
      createPost("a", 2024),
      createPost("b", 2023),
      createPost("c", 2024),
      createPost("d", 2022),
      createPost("e", 2023),
    ];

    const grouped = groupPostsByYear(posts);

    expect(grouped.map(({ year }) => year)).toEqual([2024, 2023, 2022]);
    expect(ids(grouped[0]?.posts ?? [])).toEqual(["a", "c"]);
    expect(ids(grouped[1]?.posts ?? [])).toEqual(["b", "e"]);
    expect(ids(grouped[2]?.posts ?? [])).toEqual(["d"]);
  });

  it("preserves input order within each year", () => {
    const posts = [
      createPost("first", 2025),
      createPost("second", 2025),
      createPost("third", 2025),
    ];

    const grouped = groupPostsByYear(posts);

    expect(grouped).toHaveLength(1);
    expect(ids(grouped[0]?.posts ?? [])).toEqual(["first", "second", "third"]);
  });

  it("sorts years descending regardless of input order", () => {
    const posts = [createPost("old", 2020), createPost("new", 2026), createPost("mid", 2023)];

    const grouped = groupPostsByYear(posts);

    expect(grouped.map(({ year }) => year)).toEqual([2026, 2023, 2020]);
  });
});
