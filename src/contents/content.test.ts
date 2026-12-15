import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const emojiPattern = /\p{Extended_Pictographic}/u;

describe("content integrity", () => {
  it("removes emoji from modified first-party MDX files", () => {
    const files = [
      "src/contents/en/first-release.mdx",
      "src/contents/vn/first-release.mdx",
      "src/contents/en/brand-new-day.mdx",
      "src/contents/vn/brand-new-day.mdx",
    ];

    for (const file of files) {
      expect(readFileSync(file, "utf8")).not.toMatch(emojiPattern);
    }
  });

  it("softens absolute size, speed, and prevention claims in brand-new-day", () => {
    const en = readFileSync("src/contents/en/brand-new-day.mdx", "utf8").toLowerCase();
    const vn = readFileSync("src/contents/vn/brand-new-day.mdx", "utf8").toLowerCase();

    expect(en).not.toContain("increased exponentially");
    expect(en).not.toContain("from hundreds of megabytes to a mere 5mb");
    expect(en).not.toContain("prevents ai from extracting");
    expect(en).not.toContain("preventing models from learning");
    expect(vn).not.toContain("tăng theo cấp số nhân");
    expect(vn).not.toContain("chỉ còn 5mb");
    expect(vn).not.toContain("ngăn ai trích xuất");
    expect(vn).not.toContain("ngăn các mô hình học");
  });
});
