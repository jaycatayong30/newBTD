import { barangays_pinpoint } from "@/helper/constants";
import supabase from "@/hooks/supabase";
import React, { useEffect, useState, useMemo } from "react";
import { exportToCSV } from "@/helper/general";
import { pdf } from "@react-pdf/renderer";
import BrgPopulation from "@/components/template/BrgPopulation";
const BarangayPopulationWasteAnalysis = () => {
  const [wasteData, setWasteData] = useState<any[]>([]);

  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("waste")
        .select("waste_vol, barangay, created_at");

      if (error) {
        console.log(error);
      }
      if (data) {
        setWasteData(data);
      }
    };
    GET();
  }, []);

  const colorDeterminer = (val: number) => {
    const correlation = parseFloat(val.toFixed(2));
    if (correlation >= 20) {
      return "text-red bg-red/20 border border-red w-fit h-fit px-2 rounded-full";
    } else if (correlation >=  15) {
      return "text-orange bg-orange/20 border border-orange w-fit h-fit px-2 rounded-full";
    } else if (correlation >= 12) {
      return "text-green bg-green/20 border border-green w-fit h-fit px-2 rounded-full";
    } else {
      return "text-gray bg-gray/20 border border-gray w-fit h-fit px-2 rounded-full";
    }
  };

  const efficiencyDeterminer = (val: number) => {
    const correlation = parseFloat(val.toFixed(2));
    if (correlation >= 20) {
      return "High";
    } else if (correlation >= 15) {
      return "Medium";
    } else if (correlation >= 12) {
      return "Low";
    } else {
      return "Very Low";
    }
  };

  const handleDownload = async () => {
    const blob = await pdf(<BrgPopulation wasteData={wasteData} />).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "barangay-population-waste.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

   
  const summary = useMemo(() => {
    return barangays_pinpoint.map((route) => {
      const filtered = wasteData.filter((w) => w.barangay === route.name);
      const totalKg = filtered.reduce(
        (acc, curr) => acc + (parseFloat(curr.waste_vol) || 0),
        0
      );
      const totalTons = totalKg / 1000;
      const perCapitaKg = route.population > 0 ? totalKg / route.population : 0;
      const reports = filtered.length;
      const efficiency = efficiencyDeterminer(perCapitaKg);

      return {
        Barangay: route.name,
        Population: route.population,
        "Waste Volume (tons)": totalTons.toFixed(2),
        "Per Capita (kg)": perCapitaKg.toFixed(2),
        Reports: reports,
        Efficiency: efficiency,
      };
    });
  }, [wasteData]);

  return (
    <div className="bg-white p-7 w-full rounded-md mt-3 border-dgray/20 border">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="font-semibold text-xl">
            Barangay Population & Waste Analysis
          </h1>
          <p className="text-lgray text-xs">
            Detailed breakdown by barangay with efficiency metrics
          </p>
        </div>

       
        <button
          onClick={handleDownload}
          className="bg-blue text-white py-1 text-xs px-4 rounded-sm"
        >
          Export
        </button>
      </div>

      <div className="max-h-[370px] overflow-auto mt-5">
        <table className="w-full">
          <thead className="sticky top-0 bg-white">
            <tr className="text-dgray text-sm">
              <th className="text-start font-[400] pb-3">Barangay</th>
              <th className="text-start font-[400] pb-3">Population</th>
              <th className="text-start font-[400] pb-3">Waste Volume (tons)</th>
              <th className="text-start font-[400] pb-3">Per Capita (kg)</th>
              <th className="text-start font-[400] pb-3">Reports</th>
              <th className="text-start font-[400] pb-3">Efficiency</th>
            </tr>
          </thead>

          <tbody>
            {barangays_pinpoint.map((route, index) => {
              const row = summary[index];
              return (
                <tr key={index} className="border-b border-dgray/20">
                  <td className="py-4 text-xs text-dgray font-mono">{row.Barangay}</td>
                  <td className="py-4 text-xs text-dgray">{row.Population}</td>
                  <td className="py-4 text-xs text-dgray">{row["Waste Volume (tons)"]}</td>
                  <td className="py-4 text-xs text-dgray">{row["Per Capita (kg)"]}</td>
                  <td className="py-4 text-xs text-dgray">{row.Reports}</td>
                  <td className="py-4 text-xs text-dgray">
                    <span className={colorDeterminer(parseFloat(row["Per Capita (kg)"]))}>
                      {row.Efficiency}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BarangayPopulationWasteAnalysis;
