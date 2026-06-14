import { z } from "zod";
import { layerRegistry } from "./registry";

export const civicLayerSchema = z.object({
  id: z.string().min(1).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  description: z.string().min(1),
  sourceUrl: z.string().url(),
  sourceKind: z.enum(["public-gis", "future-crsp"]),
  geometry: z.enum(["point", "line", "polygon", "table"]),
  privacy: z.enum(["exact-public-asset", "generalized", "aggregated", "metadata-only"]),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  enabledByDefault: z.boolean(),
  crspReady: z.boolean()
});

export function validateLayerRegistry() {
  const parsed = z.array(civicLayerSchema).parse(layerRegistry);
  const ids = new Set(parsed.map((layer) => layer.id));
  if (ids.size !== parsed.length) {
    throw new Error("Layer registry contains duplicate ids.");
  }
  return parsed;
}
