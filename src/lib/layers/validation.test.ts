import { describe, expect, it } from "vitest";
import { validateLayerRegistry } from "./validation";

describe("layer registry", () => {
  it("contains valid unique public layer declarations", () => {
    const layers = validateLayerRegistry();
    expect(layers).toHaveLength(8);
    expect(layers.every((layer) => layer.sourceUrl.startsWith("https://"))).toBe(true);
  });
});
