"use client";

import React, { useEffect, useState } from "react";
import { barangays_pinpoint } from "@/helper/constants";
import supabase from "@/hooks/supabase";
import {
  selectedRoute,
  useSetAtom,
  useAtom,
  filterState,
} from "@/helper/atoms";
import { pdf } from "@react-pdf/renderer";
import Efficiency from "@/components/template/Efficiency";

const BarangaysBreakdowns = () => {
  const [filter] = useAtom<any>(filterState);
  const [barangays, setBarangays] = useState<any>([]);
  const setSelectedBarangay = useSetAtom(selectedRoute);

  const [barangayPredictions, setBarangayPredictions] = useState<any[]>([]);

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

  const GET = async () => {
    const { data, error } = await supabase
      .from("waste")
      .select("waste_vol, barangay, id, created_at");

    if (error) {
      console.log(error);
      return;
    }

    if (data) {
      const filtered = filterByDays(data);
      setBarangays(filtered);
    }
  };

  const colorDeterminer = (val: number) => {
    const correlation = parseFloat(val.toFixed(2));
    if (correlation >= 20) {
      return "text-red bg-red/20 border text-[10px] border-red w-fit h-fit px-2 rounded-full";
    } else if (correlation >= 15) {
      return "text-orange bg-orange/20 text-[10px] border border-orange w-fit h-fit px-2 rounded-full";
    } else if (correlation >= 12) {
      return "text-green bg-green/20 text-[10px] border border-green w-fit h-fit px-2 rounded-full";
    } else {
      return "text-gray bg-gray/20 text-[10px] border border-gray w-fit h-fit px-2 rounded-full";
    }
  };

  const efficiencyDeterminer = (val: number) => {
    const correlation = parseFloat(val.toFixed(2));
    if (correlation >= 20) return "High";
    else if (correlation >= 15) return "Medium";
    else if (correlation >= 12) return "Low";
    else return "Very Low";
  };

  useEffect(() => {
    GET();
  }, [filter]);

  useEffect(() => {
    if (barangays) {
      const computed = barangays_pinpoint.map((brg) => {
        const barangayData = barangays?.filter(
          (b: any) => b.barangay == brg.name
        );

        const totalWaste = barangayData?.reduce(
          (a: number, b: any) => a + parseFloat(b.waste_vol),
          0
        );
        const efficiency = totalWaste / brg.population;

        return {
          name: brg.name,
          totalWaste: totalWaste.toFixed(2),
          population: brg.population,
          efficiency: efficiency.toFixed(4),
          efficiencyLevel: efficiencyDeterminer(efficiency),
        };
      });

      setBarangayPredictions(computed);
    }
  }, [barangays]);

 
  const handleDownload = async () => {
    const blob = await pdf(
      <Efficiency wasteData={barangayPredictions} />
    ).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "efficiency.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-md max-h-[70%] border-dgray/20 border p-5">
      <div className="flex justify-between items-center">
        <h1 className="text-md">Barangays</h1>
        <button
          onClick={handleDownload}
          className="bg-blue text-white px-3 cursor-pointer rounded-xs text-xs py-1"
        >
          Export
        </button>
      </div>

      <div className="w-full mt-2 flex flex-col h-[95%] overflow-auto gap-2 text-center">
        {barangays_pinpoint.map((brg, index) => {
          const barangayData = barangays.filter(
            (b: any) => b.barangay === brg.name
          );
          const totalWaste = barangayData.reduce(
            (a: number, b: any) => a + parseFloat(b.waste_vol),
            0
          );
          const efficiency = totalWaste / brg.population;

          return (
            <div
              key={index}
              onClick={() => setSelectedBarangay(brg.name)}
              className="border-dgray/20 flex cursor-pointer hover:bg-dgray/10 transition-all
              items-center justify-between relative border rounded-md p-3"
            >
              <div className="text-start max-w-[70%]">
                <h1 className="text-xs">{brg.name.replace("Barangay", "")}</h1>
                <p className="text-dgray/80 text-xs">
                  {totalWaste.toFixed(2)} kg • {brg.population} population
                </p>
              </div>
              <span className={`${colorDeterminer(efficiency)}`}>
                {efficiencyDeterminer(efficiency)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BarangaysBreakdowns;
