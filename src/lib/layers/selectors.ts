import { layerRegistry } from "./registry";

export const publicGisLayers = layerRegistry.filter(
  (layer) => layer.sourceKind === "public-gis" && layer.enabledByDefault
);
