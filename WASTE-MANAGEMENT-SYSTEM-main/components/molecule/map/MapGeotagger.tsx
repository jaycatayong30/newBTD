"use client";
import React, { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import AbsoluteContainer from "@/components/merger/AbsoluteContainer";
import BarangaysBreakdowns from "./BarangaysBreakdowns";
import Summary from "./Summary";
import { barangays } from "@/helper/constants";
import supabase from "@/hooks/supabase";
import { selectedRoute, useAtom, filterState } from "@/helper/atoms";

const MapGeotagger = () => {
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
      .select(
        "waste_vol, route, truck, driver, time, finished_time, coord, truck_company, barangay, start_time, created_at"
      );

    if (error) {
      console.error("Supabase error:", error);
    } else {
      const filtered = filterByDays(data || []);
      setRoutes(filtered);
    }
  };

  useEffect(() => {
    getLocation();
  }, [filter]);  

  // Initialize map
  useEffect(() => {
    if (map.current || !mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets/style.json?key=VFDvMtywehAjCzd0L8O8`,
      center: [121.0465, 14.5826],
      zoom: 14,
      pitch: 60,
    });

    map.current.on("load", () => {
      const barangayFeatures = Object.entries(barangays).map(
        ([name, coords]) => ({
          type: "Feature",
          properties: {
            name: name.split("_").join(" "),
            color: "#" + (((1 << 24) * Math.random()) | 0).toString(16),
          },
          geometry: {
            type: "Polygon",
            coordinates: [coords],
          },
        })
      );

      const geojson = {
        type: "FeatureCollection",
        features: barangayFeatures,
      };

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

  // Handle markers display and barangay data visualization
  useEffect(() => {
    if (!map.current || routes.length === 0) return;

    if (map.current.markers) {
      map.current.markers.forEach((m: any) => m.remove());
    }
    map.current.markers = [];

    routes.forEach((route: any) => {
      if (!route.coord) return;

      const { latitude, longitude } = route.coord;
      if (!latitude || !longitude) return;

      const popup = new maplibregl.Popup({ offset: 25 }).setHTML(`
        <strong>${route.route}</strong>
        <p><strong>Barangay:</strong> ${route.barangay}</p>
        <p><strong>Driver:</strong> ${route.driver}</p>
        <p><strong>Truck:</strong> ${route.truck}</p>
        <p><strong>Company:</strong> ${route.truck_company}</p>
        <p><strong>Waste Vol:</strong> ${route.waste_vol}kg</p>
        <p><strong>Start:</strong> ${route.start_time}</p>
        <p><strong>Finished:</strong> ${route.finished_time}</p>
      `);

      const marker = new maplibregl.Marker({ color: "#e63946" })
        .setLngLat([longitude, latitude])
        .setPopup(popup)
        .addTo(map.current);

      map.current.markers.push(marker);

      // Optional: center to first record
      if (route === routes[0]) {
        map.current.flyTo({ center: [longitude, latitude], zoom: 14 });
      }
    });
  }, [routes]);

  // Focus on selected barangay
  useEffect(() => {
    if (!map.current || !selectedBarangay) return;

    const features = map.current.querySourceFeatures("barangays");
    const matchedFeature = features.find(
      (f: any) =>
        f.properties.name.toLowerCase() === selectedBarangay.toLowerCase()
    );

    if (matchedFeature) {
      const coordinates = matchedFeature.geometry.coordinates[0];
      const lngs = coordinates.map((c: number[]) => c[0]);
      const lats = coordinates.map((c: number[]) => c[1]);

      const centerLng = lngs.reduce((sum: any, val: any) => sum + val, 0) / lngs.length;
      const centerLat = lats.reduce((sum: any, val: any) => sum + val, 0) / lats.length;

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
    <div className="h-[92.3%] max-2xl:h-[90.4%] w-full overflow-auto relative">
      <div ref={mapContainer} className="h-full" />
      <AbsoluteContainer className="absolute top-1 right-1 p-5 w-[20%] max-xl:w-fit overflow-auto h-[95%] flex flex-col gap-4">
        <Summary />
        <BarangaysBreakdowns />
      </AbsoluteContainer>
    </div>
  );
};

export default MapGeotagger;
