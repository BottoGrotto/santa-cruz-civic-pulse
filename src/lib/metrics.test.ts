import { describe, expect, it } from "vitest";
import { responseAgeSummary } from "./metrics";

describe("metrics", () => {
  it("summarizes response ages", () => {
    const summary = responseAgeSummary(
      [
        { requestId: "1", category: "pothole", status: "open", submittedDate: "2026-01-01" },
        { requestId: "2", category: "streetlight", status: "open", submittedDate: "2026-01-03" }
      ],
      new Date("2026-01-05T00:00:00Z")
    );

    expect(summary).toEqual({ count: 2, medianDaysOpen: 3, maxDaysOpen: 4 });
  });
});
