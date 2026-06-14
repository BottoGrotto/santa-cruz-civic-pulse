export type LayerGeometry = "point" | "line" | "polygon" | "table";
export type LayerPrivacy = "exact-public-asset" | "generalized" | "aggregated" | "metadata-only";
export type SourceKind = "public-gis" | "future-crsp";

export interface CivicLayer {
  id: string;
  name: string;
  description: string;
  sourceUrl: string;
  sourceKind: SourceKind;
  geometry: LayerGeometry;
  privacy: LayerPrivacy;
  color: `#${string}`;
  enabledByDefault: boolean;
  crspReady: boolean;
}
