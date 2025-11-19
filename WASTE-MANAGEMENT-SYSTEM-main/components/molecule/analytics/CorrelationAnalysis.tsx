import supabase from "@/hooks/supabase";
import React, { useEffect, useState, useMemo } from "react";
import { barangays_pinpoint } from "@/helper/constants";
import { pdf } from "@react-pdf/renderer";
import Main from "@/components/template/Main";
const CorrelationAnalysis = () => {
  const [wasteData, setWasteData] = useState<any[]>([]);

  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("waste")
        .select("waste_vol, barangay, created_at");

      if (error) console.log(error);
      if (data) setWasteData(data);
    };
    GET();
  }, []);

  const barangaySummary = useMemo(() => {
    return barangays_pinpoint.map((row) => {
      const totalWaste = wasteData
        .filter((item) => item.barangay === row.name)
        .reduce((acc, item) => acc + parseInt(item.waste_vol), 0);

      const population = row.population;
      const ratio = population === 0 ? 0 : totalWaste / population;

      return {
        Barangay: row.name,
        Population: population,
        "Waste Volume (kg)": totalWaste,
        "Ratio (Waste/Pop)": ratio.toFixed(2),
      };
    });
  }, [wasteData]);

  const handleDownload = async () => {
    const blob = await pdf(<Main wasteData={wasteData} />).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "solid-waste-&-estimate-waste-projection.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white p-7 w-full rounded-md mt-3 border-dgray/20 border">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="font-semibold text-xl">Correlation Analysis</h1>
          <p className="text-lgray text-xs">
            Waste volume vs. population per barangay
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
              <th className="text-start font-[400] pb-3">Waste Volume (kg)</th>
              <th className="text-start font-[400] pb-3">Ratio (Waste/Pop)</th>
            </tr>
          </thead>
          <tbody>
            {barangaySummary.map((row, index) => (
              <tr key={index} className="border-b border-dgray/20">
                <td className="py-4 text-xs text-dgray font-mono">{row.Barangay}</td>
                <td className="py-4 text-xs text-dgray">{row.Population}</td>
                <td className="py-4 text-xs text-dgray">{row["Waste Volume (kg)"]}</td>
                <td className="py-4 text-xs text-dgray">{row["Ratio (Waste/Pop)"]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CorrelationAnalysis;
