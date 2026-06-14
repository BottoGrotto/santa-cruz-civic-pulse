# Architecture

Santa Cruz Civic Pulse is a Next.js App Router application with a map-first dashboard.

## Major Parts

- `src/app`: route and page composition.
- `src/components`: UI components, including the map shell and layer controls.
- `src/lib/layers`: source-independent layer registry, selectors, and validation.
- `src/lib/crsp`: future CRSP record contracts.
- `src/lib/privacy.ts`: sensitive-category rules and aggregation helpers.
- `src/lib/normalize.ts`: future CRSP normalization.

Map components consume layer declarations instead of hardcoding source URLs. That keeps public GIS sources, privacy classifications, and future CRSP wiring reviewable in one place.

## Runtime Data

v0.1 reads public ArcGIS FeatureServer endpoints directly from the browser via deck.gl. No server-side secrets, API keys, or paid services are required.

## Future CRSP Data

Future CRSP data should enter through a normalization module, pass privacy handling, then render through the same layer registry model.
