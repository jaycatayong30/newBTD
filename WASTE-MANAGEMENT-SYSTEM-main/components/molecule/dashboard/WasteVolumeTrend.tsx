"use client";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });
import { ApexOptions } from "apexcharts";
import supabase from "@/hooks/supabase";

const WasteVolumeTrend = ({ filter }: { filter: string }) => {
  const [series, setSeries] = useState<any[]>([]);

  const daysOfWeek = [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
  ];

   
  const getStartDate = (filter: string) => {
    const now = new Date();
    const start = new Date();

    switch (filter) {
      case "7 days":
        start.setDate(now.getDate() - 6);
        break;
      case "30 days":
        start.setDate(now.getDate() - 29);
        break;
      case "90 days":
        start.setDate(now.getDate() - 89);
        break;
      case "365 days":
        start.setDate(now.getDate() - 364);
        break;
      default:
        start.setFullYear(now.getFullYear() - 10);
    }

    return start;
  };

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from("waste")
        .select("created_at, waste_vol");

      if (error) {
        console.error("Supabase error:", error);
        return;
      }

      const volumeByDay: Record<string, number> = {};
      daysOfWeek.forEach(day => (volumeByDay[day] = 0));

      const startDate = getStartDate(filter);

      data
        ?.filter((item: any) => new Date(item.created_at) >= startDate)  
        .forEach((item: any) => {
          const date = new Date(item.created_at);
          const day = daysOfWeek[date.getDay()];
          volumeByDay[day] += parseFloat(item.waste_vol) || 0;
        });

      setSeries([
        {
          name: "Waste Volume",
          data: daysOfWeek.map(day => volumeByDay[day]),
        },
      ]);
    };

    fetchData();
  }, [filter]);

  const chartOptions: ApexOptions = {
    chart: {
      type: "line",
      toolbar: { show: true },
      zoom: { enabled: false },
    },
    stroke: {
      curve: "smooth",
      width: 3,
      colors: ["#4CAF50"],
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: daysOfWeek,
      title: { text: "Days of the Week" },
    },
    yaxis: {
      title: { text: "Waste Volume (kg)" },
      tickAmount: 5,  
      labels: {
        formatter: (val: number) => val.toFixed(0),
      },
      min: 0, // start at 0
    },
    tooltip: {
      y: {
        formatter: (val: number) => `${val} kg`,
      },
    },
    markers: {
      size: 5,
      colors: ["#4CAF50"],
      strokeColors: "#fff",
      strokeWidth: 2,
    },
  };

  return (
    <div className="bg-white p-5 w-full rounded-md mt-2 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Waste Type Distribution</h1>
      <p className="text-lgray text-xs mb-3">
        Daily waste collection volume (kg) — {filter}
      </p>
      <ReactApexChart
        options={chartOptions}
        series={series}
        type="line"
        height={350}
      />
    </div>
  );
};

export default WasteVolumeTrend;
