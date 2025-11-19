"use client";

import React, { useEffect, useState } from "react";
import supabase from "@/hooks/supabase";
import { barangays_pinpoint } from "@/helper/constants";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import PredictionModal from "./PredictionModal";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const WasteBarGraph = () => {
  const [wasteData, setWasteData] = useState<any[]>([]);

 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data, error } = await supabase
          .from("waste")
          .select("waste_vol, created_at, barangay");

        if (error) throw error;

        const currentMonth = new Date().getMonth();
        const filteredData = data.filter(
          (item: any) => new Date(item.created_at).getMonth() === currentMonth
        );

        const groupedWaste: any = {};
        filteredData.forEach((item: any) => {
          groupedWaste[item.barangay] =
            (groupedWaste[item.barangay] || 0) + parseFloat(item.waste_vol);
        });

        const wasteResult = barangays_pinpoint.map((b: any) => ({
          name: b.name,
          population: b.population,
          waste: groupedWaste[b.name] || 0,
        }));

        setWasteData(wasteResult);
      } catch (err) {
        console.error("Error fetching waste data:", err);
      }
    };

    fetchData();
  }, []);

 
  const chartOptions: ApexOptions = {
    chart: { type: "bar", toolbar: { show: true } },
    plotOptions: { bar: { horizontal: false, columnWidth: "45%" } },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ["transparent"] },
    xaxis: {
      categories: wasteData.map((b) => b.name.replace("Barangay", "")),
      title: { text: "Barangays" },
    },
    yaxis: {
      title: { text: "Values" },
      tickAmount: 5,
      labels: {
        formatter: (val: number) => val.toFixed(0),
      },
      min: 0,
    },
    fill: { opacity: 1 },
    tooltip: { y: { formatter: (val: number) => `${val}` } },
    colors: ["#2563eb", "#4CAF50"],
    legend: { position: "top" },
  };

  const chartSeries = [
    { name: "Population", data: wasteData.map((b) => b.population) },
    { name: "Waste (kg)", data: wasteData.map((b) => b.waste) },
  ];

  return (
    <div className="bg-white p-5 w-full rounded-md mt-2 border border-gray-200">
      <h1 className="font-semibold text-xl mb-2">Barangay Waste Analysis</h1>
      <p className="text-gray-500 text-xs mb-3">
        Comparison of population and waste volume per barangay (current month)
      </p>

       

      <ReactApexChart
        options={chartOptions}
        series={chartSeries}
        type="bar"
        height={350}
      />
    </div>
  );
};

export default WasteBarGraph;
