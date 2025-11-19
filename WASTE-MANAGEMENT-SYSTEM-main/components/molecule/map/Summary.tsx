import supabase from "@/hooks/supabase";
import React, { useEffect, useState } from "react";
import { filterState, useAtom } from "@/helper/atoms";

const Summary = () => {
  const [filter] = useAtom<any>(filterState);
   
  const [incidents, setIncidents] = useState<any>([]);
  const [totalVolume, setTotalVolume] = useState<any>([]);

  // helper to filter by date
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

  // helper to compute total waste volume
  const sumWaste = (data: any[]) => {
    return data.reduce((a, b) => a + parseFloat(b.waste_vol || 0), 0);
  };

  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("waste")
        .select("barangay,waste_vol,created_at");

      if (error) {
        console.error(error);
        return;
      }

      if (data) {
        setTotalVolume(data);
      }
    };
    GET();

    const getIncidents = async () => {
      const { data, error } = await supabase
        .from("reports")
        .select("id,created_at");

      if (error) {
        console.error(error);
        return;
      }

      if (data) {
        setIncidents(data);
      }
    };

    getIncidents();
  }, []);

  // apply date filter to all datasets
  const filteredWaste = filterByDays(totalVolume);
  const filteredIncidents = filterByDays(incidents);

  // compute totals
  const computation = sumWaste(filteredWaste);

  // unique barangays in filtered waste only
  const uniqueBarangays = [
    ...new Set(filteredWaste.map((item: any) => item.barangay)),
  ];

  return (
    <div className="bg-white rounded-md border-dgray/20 border p-5">
      <h1 className="text-md">Summary</h1>

      <div className="w-full mt-2 gap-2 text-center">
        <div className="border-dgray/20 border rounded-md p-3">
          <h1 className="text-blue text-lg">{computation.toFixed(2)}</h1>
          <p className="text-xs text-dgray">Total Kilograms ({filter || "7 days"})</p>
        </div>
      </div>

      <div className="w-full flex text-center items-center gap-2 mt-2">
        <div className="border-dgray/20 border rounded-md p-3 w-full">
          <h1 className="text-green text-lg">{uniqueBarangays.length}</h1>
          <p className="text-xs text-dgray">Barangays</p>
        </div>

        <div className="border-dgray/20 border rounded-md p-3 w-full">
          <h1 className="text-red text-lg">{filteredIncidents.length}</h1>
          <p className="text-xs text-dgray">Active Incidents</p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
