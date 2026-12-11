import { describe, expect, it } from "vitest";
import { isExactGap, spaced } from "./gap";

describe("isExactGap", () => {
  it("passes 100 then 130 at gap 30 and refuses 129", () => {
    const exact = [
      { at: 100, title: "open" },
      { at: 130, title: "close" },
    ];
    expect(spaced(exact, 30)).toEqual({ ok: true, count: 2 });
    expect(isExactGap(exact, 30)).toBe(true);
    expect(
      spaced(
        [
          { at: 100, title: "open" },
          { at: 129, title: "close" },
        ],
        30
      ).ok
    ).toBe(false);
  });
});
