import type { CivicLayer } from "./types";

const GIS_BASE = "https://vwgisportal.cityofsantacruz.com/server/rest/services";

export const layerRegistry: CivicLayer[] = [
  {
    id: "sidewalk-hazards",
    name: "Sidewalk Hazards",
    description: "Public SidewalkMon features. Displayed as generalized hazard context, not CRSP requests.",
    sourceUrl: `${GIS_BASE}/SidewalkMon/FeatureServer/0`,
    sourceKind: "public-gis",
    geometry: "point",
    privacy: "generalized",
    color: "#ff6b4a",
    enabledByDefault: true,
    crspReady: true
  },
  {
    id: "sharps-pickup-locations",
    name: "Sharps Pickup Locations",
    description: "Public LIMS sharps pickup location layer. Sensitive future CRSP data should be generalized.",
    sourceUrl: `${GIS_BASE}/LIMS/FeatureServer/1`,
    sourceKind: "public-gis",
    geometry: "point",
    privacy: "generalized",
    color: "#e9b44c",
    enabledByDefault: true,
    crspReady: true
  },
  {
    id: "sharps-pickup-data",
    name: "Sharps Pickup Data Table",
    description: "Public LIMS table metadata for pickup activity. Not mapped as exact complaint locations.",
    sourceUrl: `${GIS_BASE}/LIMS/FeatureServer/3`,
    sourceKind: "public-gis",
    geometry: "table",
    privacy: "metadata-only",
    color: "#f6d365",
    enabledByDefault: false,
    crspReady: true
  },
  {
    id: "water-main-leaks",
    name: "Water Main Leaks",
    description: "Public water main leak infrastructure layer.",
    sourceUrl: `${GIS_BASE}/MainLeaksSP/FeatureServer/0`,
    sourceKind: "public-gis",
    geometry: "point",
    privacy: "exact-public-asset",
    color: "#58c4c7",
    enabledByDefault: true,
    crspReady: true
  },
  {
    id: "pavement-condition",
    name: "Pavement Condition",
    description: "Public pavement condition layer for street maintenance context.",
    sourceUrl: `${GIS_BASE}/Data/FeatureServer/26`,
    sourceKind: "public-gis",
    geometry: "line",
    privacy: "exact-public-asset",
    color: "#7bd88f",
    enabledByDefault: true,
    crspReady: false
  },
  {
    id: "residential-refuse-routes",
    name: "Residential Refuse Routes",
    description: "Public residential refuse route layer.",
    sourceUrl: `${GIS_BASE}/Data/FeatureServer/28`,
    sourceKind: "public-gis",
    geometry: "line",
    privacy: "exact-public-asset",
    color: "#b9f2ff",
    enabledByDefault: true,
    crspReady: false
  },
  {
    id: "city-streetlights",
    name: "City-Maintained Streetlights",
    description: "Public city-maintained streetlight assets.",
    sourceUrl: `${GIS_BASE}/Data/FeatureServer/48`,
    sourceKind: "public-gis",
    geometry: "point",
    privacy: "exact-public-asset",
    color: "#f8f4a6",
    enabledByDefault: true,
    crspReady: true
  },
  {
    id: "code-cases-aggregated",
    name: "Code Cases Aggregated",
    description: "Active/complaint code cases represented only as privacy-safe aggregate context.",
    sourceUrl: `${GIS_BASE}/Data/FeatureServer/55`,
    sourceKind: "public-gis",
    geometry: "polygon",
    privacy: "aggregated",
    color: "#c18cff",
    enabledByDefault: true,
    crspReady: true
  }
];
