import { describe, expect, it } from "vitest";
import { normalizeCrspRecord } from "./normalize";

describe("normalization", () => {
  it("normalizes future CRSP records into app shape", () => {
    expect(
      normalizeCrspRecord({
        request_id: "CRSP-1",
        category: "streetlight",
        status: "open",
        submitted_date: "2026-01-01",
        public_address_block: "100 block Front St"
      })
    ).toMatchObject({
      requestId: "CRSP-1",
      publicAddressBlock: "100 block Front St"
    });
  });
});
