import { describe, expect, it } from "vitest";
import { ageInDays, parsePublicDate } from "./dates";

describe("date helpers", () => {
  it("parses ISO dates and rejects invalid dates", () => {
    expect(parsePublicDate("2026-01-05")?.getUTCFullYear()).toBe(2026);
    expect(parsePublicDate("not-a-date")).toBeNull();
  });

  it("computes nonnegative age in days", () => {
    expect(ageInDays("2026-01-01", new Date("2026-01-04T12:00:00Z"))).toBe(3);
    expect(ageInDays("2026-01-05", new Date("2026-01-04T12:00:00Z"))).toBe(0);
  });
});
