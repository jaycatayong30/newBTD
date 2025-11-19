"use client";
import React, { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { barangays, barangays_pinpoint } from "@/helper/constants";
import supabase from "@/hooks/supabase";
import { selectedRoute, filterState, useAtom } from "@/helper/atoms";
import AbsoluteContainer from "@/components/merger/AbsoluteContainer";
import BarangaysBreakdowns from "./BarangaysBreakdowns";
import Summary from "./Summary";
import PredictionModal from "../analytics/PredictionModal";

const Heatmap = () => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<any>(null);
  const [routes, setRoutes] = useState<any>([]);
  const [selectedBarangay] = useAtom(selectedRoute);
  const [filter] = useAtom<any>(filterState);

 
  const filterByDays = (data: any[]) => {
    let days = 7;
    if (filter === "7 days") days = 7;
    if (filter === "30 days") days = 30;
    if (filter === "90 days") days = 90;
    if (filter === "365 days") days = 365;

    const now = new Date();
    const cutoff = new Date();
    cutoff.setDate(now.getDate() - days);

    return data.filter((item) => new Date(item.created_at) >= cutoff);
  };

  
  const getLocation = async () => {
    const { data, error } = await supabase
      .from("waste")
      .select("waste_vol, coord, barangay, created_at");

    if (error) console.error("Supabase error:", error);
    else {
      const filtered = filterByDays(data || []);
      setRoutes(filtered);
    }
  };

  useEffect(() => {
    getLocation();
  }, [filter]);  

  // Map initialization
  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style:
        "https://api.maptiler.com/maps/streets/style.json?key=VFDvMtywehAjCzd0L8O8",
      center: [121.0465, 14.5826],
      zoom: 13.5,
      pitch: 60,
    });

    map.current.on("load", () => {
      const features = Object.entries(barangays).map(([name, coords]) => ({
        type: "Feature",
        properties: {
          name: name.replace(/_/g, " "),
          color: "#" + (((1 << 24) * Math.random()) | 0).toString(16),
        },
        geometry: { type: "Polygon", coordinates: [coords] },
      }));

      const geojson = { type: "FeatureCollection", features };

      map.current.addSource("barangays", { type: "geojson", data: geojson });

      map.current.addLayer({
        id: "barangays-fill",
        type: "fill",
        source: "barangays",
        paint: {
          "fill-color": ["get", "color"],
          "fill-opacity": 0.3,
        },
      });

      map.current.addLayer({
        id: "barangays-outline",
        type: "line",
        source: "barangays",
        paint: {
          "line-color": ["get", "color"],
          "line-width": 2,
        },
      });
    });
  }, []);

  const efficiencyDeterminer = (val: number) => {
    if (val >= 20) return "High";
    if (val >= 15) return "Medium";
    if (val >= 12) return "Low";
    return "Very Low";
  };

  const colorDeterminer = (val: number) => {
    if (val >= 20) return "#ef4444"; // red
    if (val >= 15) return "#f97316"; // orange
    if (val >= 12) return "#22c55e"; // green
    return "#9ca3af"; // gray
  };

  // Apply markers on map
  useEffect(() => {
    if (!map.current || routes.length === 0) return;

    if (map.current.markers) map.current.markers.forEach((m: any) => m.remove());
    map.current.markers = [];

    const barangaySummary: Record<string, { totalWaste: number; coords: [number, number][] }> = {};

    routes.forEach((route: any) => {
      if (!route.coord || !route.barangay) return;
      const { latitude, longitude } = route.coord;
      if (!latitude || !longitude) return;

      const name = route.barangay;
      const wasteVol = Number(route.waste_vol) || 0;

      if (!barangaySummary[name]) {
        barangaySummary[name] = { totalWaste: wasteVol, coords: [[longitude, latitude]] };
      } else {
        barangaySummary[name].totalWaste += wasteVol;
        barangaySummary[name].coords.push([longitude, latitude]);
      }
    });

    const features = Object.entries(barangaySummary).map(([barangay, { totalWaste, coords }]) => {
      const avgLng = coords.reduce((sum, c) => sum + c[0], 0) / coords.length;
      const avgLat = coords.reduce((sum, c) => sum + c[1], 0) / coords.length;
      const barangayData = barangays_pinpoint.find(
        (b) => b.name.toLowerCase() === barangay.toLowerCase()
      );
      const population = barangayData?.population || 1;
      const ratio = totalWaste / population;

      return {
        type: "Feature",
        geometry: { type: "Point", coordinates: [avgLng, avgLat] },
        properties: {
          barangay,
          totalWaste,
          ratio,
          efficiency: efficiencyDeterminer(ratio),
          color: colorDeterminer(ratio),
        },
      };
    });

    const geojson = { type: "FeatureCollection", features };

    if (map.current.getSource("heatmap")) {
      (map.current.getSource("heatmap") as any).setData(geojson);
    } else {
      map.current.addSource("heatmap", { type: "geojson", data: geojson });
      map.current.addLayer({
        id: "heatmap-layer",
        type: "circle",
        source: "heatmap",
        paint: {
          "circle-radius": ["interpolate", ["linear"], ["get", "ratio"], 0.5, 15, 0.7, 25, 0.9, 35],
          "circle-color": ["get", "color"],
          "circle-opacity": 0.85,
        },
      });
    }

    // Add markers
    features.forEach((feature: any) => {
      const popup = new maplibregl.Popup({ offset: 25 }).setHTML(`
        <strong>${feature.properties.barangay}</strong><br/>
        <p><strong>Total Waste:</strong> ${feature.properties.totalWaste.toFixed(2)} kg</p>
        <p><strong>Efficiency:</strong> ${feature.properties.efficiency}</p>
      `);

      const marker = new maplibregl.Marker({
        color: feature.properties.color,
      })
        .setLngLat(feature.geometry.coordinates)
        .setPopup(popup)
        .addTo(map.current);

      map.current.markers.push(marker);
    });
  }, [routes]);

  // Fly-to logic
  useEffect(() => {
    if (!map.current || !selectedBarangay) return;

    const features = map.current.querySourceFeatures("barangays");
    const matchedFeature = features.find(
      (f: any) => f.properties.name.toLowerCase() === selectedBarangay.toLowerCase()
    );

    if (matchedFeature) {
      const coordinates = matchedFeature.geometry.coordinates[0];
      const lngs = coordinates.map((c: number[]) => c[0]);
      const lats = coordinates.map((c: number[]) => c[1]);
      const centerLng = lngs.reduce((sum: number, val: number) => sum + val, 0) / lngs.length;
      const centerLat = lats.reduce((sum: number, val: number) => sum + val, 0) / lats.length;

      map.current.flyTo({
        center: [centerLng, centerLat],
        zoom: 15,
        speed: 1.2,
        curve: 1.5,
        essential: true,
      });
    }
  }, [selectedBarangay]);

  return (
    <div className="h-[92.3%] w-full overflow-auto relative">
      <div ref={mapContainer} className="h-full" />

      <AbsoluteContainer className="absolute top-1 left-1 p-5 w-[81%] overflow-auto h-[30%] flex flex-col gap-4">
        <PredictionModal />
      </AbsoluteContainer>

      <AbsoluteContainer className="absolute top-1 right-1 p-5 w-[20%] overflow-auto h-[95%] flex flex-col gap-4">
        <Summary />
        <BarangaysBreakdowns />
      </AbsoluteContainer>
    </div>
  );
};

export default Heatmap;
