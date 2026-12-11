import { describe, expect, it } from "vitest";
import { diffLines, diffStats, splitDiff } from "../src/diff";

describe("diffLines", () => {
  it("detects additions and removals", () => {
    const lines = diffLines("a\nb\nc", "a\nx\nc");
    expect(lines.map((l) => [l.kind, l.text])).toEqual([
      ["equal", "a"], ["remove", "b"], ["add", "x"], ["equal", "c"],
    ]);
    expect(diffStats(lines)).toEqual({ added: 1, removed: 1, unchanged: 2 });
  });

  it("handles empty sides", () => {
    expect(diffLines("", "new")).toEqual([
      { kind: "remove", text: "", oldLineNo: 1 },
      { kind: "add", text: "new", newLineNo: 1 },
    ]);
  });

  it("splits changed blocks into aligned rows", () => {
    const split = splitDiff(diffLines("a\nb", "a\nx\ny"));
    expect(split.left.map((l) => l.text)).toEqual(["a", "b", ""]);
    expect(split.right.map((l) => l.text)).toEqual(["a", "x", "y"]);
  });
});
