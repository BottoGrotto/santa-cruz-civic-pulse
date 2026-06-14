import { describe, expect, it } from "vitest";
import { aggregateByCategory, redactCrspRecord, requiresAggregation } from "./privacy";

describe("privacy helpers", () => {
  it("flags sensitive residential and complaint categories", () => {
    expect(requiresAggregation("Sharps")).toBe(true);
    expect(requiresAggregation("streetlight")).toBe(false);
  });

  it("removes exact coordinates and public descriptions for sensitive records", () => {
    const redacted = redactCrspRecord({
      requestId: "abc",
      category: "Sharps",
      status: "open",
      submittedDate: "2026-01-01",
      latitude: 36.97,
      longitude: -122.03,
      publicDescription: "near a home",
      publicAddressBlock: "100 block Pacific Ave"
    });

    expect(redacted.latitude).toBeUndefined();
    expect(redacted.longitude).toBeUndefined();
    expect(redacted.publicDescription).toBeUndefined();
    expect(redacted.publicAddressBlock).toBe("100 block Pacific Ave");
  });

  it("aggregates category counts", () => {
    expect(
      aggregateByCategory([
        { requestId: "1", category: "Leaks", status: "open", submittedDate: "2026-01-01" },
        { requestId: "2", category: "Leaks", status: "closed", submittedDate: "2026-01-02" }
      ])
    ).toEqual({ Leaks: 2 });
  });
});
