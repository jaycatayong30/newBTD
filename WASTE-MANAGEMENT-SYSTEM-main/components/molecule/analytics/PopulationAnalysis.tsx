"use client";
import { barangays_pinpoint } from "@/helper/constants";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import supabase from "@/hooks/supabase";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const PopulationAnalysis = ({ filter }: { filter: string }) => {
  const [wasteData, setWasteData] = useState<any[]>([]);

  useEffect(() => {
    const GET = async () => {
     
      let days = parseInt(filter) || 7;
      const fromDate = new Date();
      fromDate.setDate(fromDate.getDate() - days);

      const { data, error } = await supabase
        .from("waste")
        .select("waste_vol, barangay, created_at")
        .gte("created_at", fromDate.toISOString());  

      if (error) {
        console.log(error);
      }
      if (data) {
        setWasteData(data);
      }
    };
    GET();
  }, [filter]);  

   
  const wasteByBarangay = barangays_pinpoint.map((b) => {
    const totalWasteKg = wasteData
      .filter((w) => w.barangay === b.name)
      .reduce((sum, w) => sum + parseFloat(w.waste_vol || 0), 0);

    return totalWasteKg / 1000; 
  });

  const series = [
    {
      name: "Population",
      data: barangays_pinpoint.map((b) => b.population),
    },
    {
      name: "Waste Volume (tons)",
      data: wasteByBarangay,
    },
  ];

  const chartOptions: ApexOptions = {
    chart: {
      type: "bar",
      height: 350,
    },
    colors: ["#1c4fd4", "#dc2626"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "80%",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: barangays_pinpoint.map((b) => b.name.replace("Barangay", "")),
      title: { text: "Barangays" },
    },
   
    yaxis: {
     title: { text: "Population / Waste (tons)" },
      tickAmount: 5,  
      labels: {
        formatter: (val: number) => val.toFixed(0),
      },
      min: 0, 
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (val: number, opts?: any) => {
          const seriesIndex = opts?.seriesIndex;
          if (seriesIndex === 1) {
            return val.toFixed(1) + " tons";
          }
          return val.toLocaleString();
        },
      },
    },
  };

  

  return (
    <div className="bg-white p-5 rounded-md mt-3 border-dgray/20 border">
      <div>
        <h1 className="font-semibold text-xl">
          Population Impact on Waste Generation
        </h1>
        <p className="text-lgray text-xs">
          Analysis of how population affects waste volume across barangays
        </p>
      </div>

      <div className="mt-5">
        <ReactApexChart
          options={chartOptions}
          series={series}
          type="bar"
          height={450}
          width={"99%"}
        />
      </div>
    </div>
  );
};

export default PopulationAnalysis;
