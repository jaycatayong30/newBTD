 
import supabase from "@/hooks/supabase";
import React, { useEffect, useState, useMemo } from "react";

import AverageWaste from "@/components/template/AverageWaste";
import { pdf } from "@react-pdf/renderer";
const TotalTrips = () => {
  const [wasteData, setWasteData] = useState<any[]>([]);

  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("waste")
        .select("waste_vol, created_at");

      if (error) {
        console.log(error);
      }
      if (data) {
        setWasteData(data);
      }
    };
    GET();
  }, []);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const daysInMonth = (month: number, year: number) =>
    new Date(year, month + 1, 0).getDate();

 
  const monthlySummary = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();

    return months.map((month, index) => {
      const monthlyData = wasteData.filter((w) => {
        const d = new Date(w.created_at);
        return d.getMonth() === index && d.getFullYear() === year;
      });

      const totalKg = monthlyData.reduce(
        (acc, curr) => acc + (parseFloat(curr.waste_vol) || 0),
        0
      );
      const totalTons = totalKg / 1000;

      const days = daysInMonth(index, year);
      const dailyAvgWaste = days > 0 ? totalTons / days : 0;
      const dailyAvgTrips = days > 0 ? monthlyData.length / days : 0;
      const monthlyTrips = monthlyData.length;

      return {
        Month: month,
        "Waste Volume (tons)": totalTons.toFixed(2),
        "Daily Avg. Waste (tons)": dailyAvgWaste.toFixed(2),
        "Daily Avg. Trips": dailyAvgTrips.toFixed(2),
        "Monthly Trips": monthlyTrips,
      };
    });
  }, [wasteData]);


    const handleDownload = async () => {

      if(wasteData.length == 0) return 0

    const blob = await pdf(<AverageWaste wasteData={wasteData} />).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "average-waste-and-trips.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white p-7 w-full rounded-md mt-3 border-dgray/20 border">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="font-semibold text-xl">
           Average Waste Volume & Trips Analysis
          </h1>
          <p className="text-lgray text-xs">
            Detailed breakdown by month with efficiency metrics
          </p>
        </div>

        {/* 🔹 Export monthlySummary instead of raw wasteData */}
        <button
          onClick={() => handleDownload()}
          className="bg-blue text-white py-1 text-xs px-4 rounded-sm"
        >
          Export
        </button>
      </div>

      <div className="max-h-[370px] overflow-auto mt-5">
        <table className="w-full">
          <thead className="sticky top-0 bg-white">
            <tr className="text-dgray text-sm">
              <th className="text-start font-[400] pb-3">Month</th>
              <th className="text-start font-[400] pb-3">Waste Volume (tons)</th>
              <th className="text-start font-[400] pb-3">Daily Avg. Waste (tons)</th>
              <th className="text-start font-[400] pb-3">Daily Avg. Trips</th>
              <th className="text-start font-[400] pb-3">Monthly Trips</th>
            </tr>
          </thead>

          <tbody>
            {monthlySummary.map((row, index) => (
              <tr key={index} className="border-b border-dgray/20">
                <td className="py-4 text-xs text-dgray font-mono">{row.Month}</td>
                <td className="py-4 text-xs text-dgray">{row["Waste Volume (tons)"]}</td>
                <td className="py-4 text-xs text-dgray">{row["Daily Avg. Waste (tons)"]}</td>
                <td className="py-4 text-xs text-dgray">{row["Daily Avg. Trips"]}</td>
                <td className="py-4 text-xs text-dgray">{row["Monthly Trips"]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TotalTrips;
