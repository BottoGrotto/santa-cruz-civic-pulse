"use client";

import { GeoJsonLayer, ScatterplotLayer } from "@deck.gl/layers";
import { MapboxOverlay } from "@deck.gl/mapbox";
import maplibregl from "maplibre-gl";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CivicLayer } from "@/lib/layers/types";

const CENTER: [number, number] = [-122.0308, 36.9741];

export function CivicMap({ layers }: { layers: CivicLayer[] }) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const overlayRef = useRef<MapboxOverlay | null>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "OpenStreetMap contributors"
          }
        },
        layers: [{ id: "osm", type: "raster", source: "osm", paint: { "raster-opacity": 0.62 } }]
      },
      center: CENTER,
      zoom: 12.6,
      pitch: 35,
      bearing: -18,
      maxBounds: [
        [-122.13, 36.9],
        [-121.92, 37.06]
      ]
    });

    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), "bottom-right");
    const overlay = new MapboxOverlay({ interleaved: false, layers: [] });
    map.addControl(overlay);

    map.on("load", () => setMapReady(true));
    mapRef.current = map;
    overlayRef.current = overlay;

    return () => {
      overlay.finalize();
      map.remove();
      overlayRef.current = null;
      mapRef.current = null;
    };
  }, []);

  const deckLayers = useMemo(() => layers.map(createDeckLayer), [layers]);

  useEffect(() => {
    if (mapReady) {
      overlayRef.current?.setProps({ layers: deckLayers });
    }
  }, [deckLayers, mapReady]);

  return (
    <div className="relative h-full min-h-[62vh]">
      <div ref={mapContainerRef} className="h-full min-h-[62vh] w-full" />
      <div className="pointer-events-none absolute left-4 top-4 max-w-md rounded-lg border border-white/10 bg-harbor/90 p-4 shadow-civic backdrop-blur">
        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-civic">Live Map</div>
        <p className="mt-2 text-sm text-reef">
          Showing public GIS layers from City of Santa Cruz services. CRSP service-request data is
          not connected in this release.
        </p>
      </div>
      {!mapReady ? (
        <div className="absolute inset-0 grid place-items-center bg-harbor/70 text-sm text-fog">
          Loading public map layers...
        </div>
      ) : null}
    </div>
  );
}

function createDeckLayer(layer: CivicLayer) {
  if (layer.privacy === "aggregated") {
    return new ScatterplotLayer({
      id: `${layer.id}-privacy-placeholder`,
      data: [{ position: CENTER, count: 1 }],
      getPosition: (d: { position: [number, number] }) => d.position,
      getFillColor: hexToRgba(layer.color, 120),
      getRadius: 1200,
      radiusUnits: "meters",
      stroked: true,
      getLineColor: hexToRgba("#ecf7f6", 160),
      lineWidthMinPixels: 1
    });
  }

  if (layer.geometry === "table" || layer.privacy === "metadata-only") {
    return new GeoJsonLayer({
      id: `${layer.id}-metadata-only`,
      data: [],
      pickable: false
    });
  }

  return new GeoJsonLayer({
    id: layer.id,
    data: arcGisGeoJsonUrl(layer.sourceUrl),
    pickable: true,
    opacity: 0.82,
    pointRadiusMinPixels: layer.privacy === "generalized" ? 5 : 3,
    pointRadiusMaxPixels: layer.privacy === "generalized" ? 14 : 10,
    getPointRadius: layer.privacy === "generalized" ? 55 : 30,
    getFillColor: hexToRgba(layer.color, 90),
    getLineColor: hexToRgba(layer.color, 210),
    getLineWidth: layer.geometry === "line" ? 4 : 1,
    lineWidthMinPixels: layer.geometry === "line" ? 2 : 1,
    stroked: true,
    filled: layer.geometry !== "line"
  });
}

function arcGisGeoJsonUrl(sourceUrl: string) {
  const url = new URL(`${sourceUrl.replace(/\/$/, "")}/query`);
  url.searchParams.set("where", "1=1");
  url.searchParams.set("outFields", "*");
  url.searchParams.set("returnGeometry", "true");
  url.searchParams.set("f", "geojson");
  return url.toString();
}

function hexToRgba(hex: string, alpha: number): [number, number, number, number] {
  const value = hex.replace("#", "");
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return [r, g, b, alpha];
}
