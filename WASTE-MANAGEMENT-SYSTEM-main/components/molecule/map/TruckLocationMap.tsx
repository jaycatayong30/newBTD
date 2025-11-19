"use client";
import React, { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { barangays } from "@/helper/constants";
import supabase from "@/hooks/supabase";
import { useAtom } from "jotai";
import { filterState } from "@/helper/atoms";

const TruckLocationMap = () => {
  const mapContainer = useRef<any>(null);
  const map = useRef<any>(null);
  const [drivers, setDrivers] = useState<any[]>([]);
  const markerRef = useRef<Record<string, any>>({});
  const [filter] = useAtom(filterState);

  const truckDet = JSON.parse(localStorage.getItem("role") || "{}").name;

  const schema: any = [
    { event: "*", schema: "public", table: "location_pool" },
    {
      event: "*",
      schema: "public",
      table: "location_pool",
      filter: `truck=eq.${truckDet}`,
    },
  ];

  const filterByDays = (data: any[]) => {
    let days = 7;
    if (filter === "30 days") days = 30;
    if (filter === "90 days") days = 90;
    if (filter === "365 days") days = 365;

    const now = new Date();
    const cutoff = new Date();
    cutoff.setDate(now.getDate() - days);
    return data.filter((item: any) => new Date(item.created_at) >= cutoff);
  };

  useEffect(() => {
    const handleFetchCatched = async () => {
      const { data } = await supabase
        .from("location_pool")
        .select("*")
        .order("created_at", { ascending: false });
      if (data) setDrivers(data);
    };
    handleFetchCatched();
  }, [truckDet]);

  useEffect(() => {
    const channel = supabase
      .channel("truck-location-changes")
      .on(
        "postgres_changes",
        schema[truckDet ? 1 : 0],
        async (payload: any) => {
          console.log("Realtime update:", payload.new);
          // only update if the new data actually changed
          setDrivers((prev) => {
            const exists = prev.find((p) => p.id === payload.new.id);
            if (exists) {
              return prev.map((p) =>
                p.id === payload.new.id ? payload.new : p
              );
            }
            return [payload.new, ...prev];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    if (map.current || !mapContainer.current) {
      if (map.current) return;
    }

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets/style.json?key=VFDvMtywehAjCzd0L8O8`,
      center: [121.0465, 14.5826],
      zoom: 12,
      pitch: 45,
    });

    map.current.on("load", () => {
      const barangayFeatures = Object.entries(barangays).map(
        ([name, coords]) => ({
          type: "Feature",
          properties: {
            name: name.split("_").join(" "),
            color: "#" + (((1 << 24) * Math.random()) | 0).toString(16),
          },
          geometry: { type: "Polygon", coordinates: [coords] },
        })
      );

      map.current.addSource("barangays", {
        type: "geojson",
        data: { type: "FeatureCollection", features: barangayFeatures },
      });

      map.current.addLayer({
        id: "barangays-fill",
        type: "fill",
        source: "barangays",
        paint: { "fill-color": ["get", "color"], "fill-opacity": 0.7 },
      });

      map.current.addLayer({
        id: "barangays-outline",
        type: "line",
        source: "barangays",
        paint: { "line-color": ["get", "color"], "line-width": 2 },
      });
    });
  }, []);

  useEffect(() => {
    if (!map.current || !Array.isArray(drivers)) return;

    const filtered = filterByDays(drivers);

    filtered.forEach((d: any) => {
      if (!d.coord?.latitude || !d.coord?.longitude) return;

      // If marker already exists, just update its position
      if (markerRef.current[d.id]) {
        markerRef.current[d.id].setLngLat([
          d.coord.longitude,
          d.coord.latitude,
        ]);
        return;
      }

      const popup = new maplibregl.Popup({
        offset: 25,
        closeOnClick: false,
      }).setHTML(`
        <div>
          <strong>${d.truck}</strong><br/>
          Driver: ${d.driver}<br/>
          Last update: ${new Date(d.created_at).toLocaleString()}<br/>
          Lat: ${d.coord.latitude.toFixed(6)}<br/>
          Lng: ${d.coord.longitude.toFixed(6)}
        </div>
      `);

      const el = document.createElement("div");
      el.style.backgroundImage = "url('/truck_pin.png')";
      el.style.width = "70px";
      el.style.height = "70px";
      el.style.backgroundSize = "contain";
      el.style.backgroundRepeat = "no-repeat";

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([d.coord.longitude, d.coord.latitude])
        .setPopup(popup)
        .addTo(map.current);

      markerRef.current[d.id] = marker;
    });
  }, [drivers, filter]);

  return (
    <div className="h-[92.3%] max-2xl:h-[90.4%] w-full overflow-auto relative">
      <div ref={mapContainer} className="h-full" />
    </div>
  );
};

export default TruckLocationMap;
