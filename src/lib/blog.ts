export function groupPostsByYear<T extends { data: { publishDate: Date } }>(posts: T[]) {
  const groups = new Map<number, T[]>();

  for (const post of posts) {
    const year = post.data.publishDate.getFullYear();
    const yearPosts = groups.get(year);

    if (yearPosts) {
      yearPosts.push(post);
    } else {
      groups.set(year, [post]);
    }
  }

  return [...groups.entries()]
    .sort(([yearA], [yearB]) => yearB - yearA)
    .map(([year, yearPosts]) => ({ year, posts: yearPosts }));
}
