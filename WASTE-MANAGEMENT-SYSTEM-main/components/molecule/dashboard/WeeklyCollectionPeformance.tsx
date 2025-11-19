"use client";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});
import { ApexOptions } from "apexcharts";
import supabase from "@/hooks/supabase";

const WeeklyCollectionPerformance = ({ filter }: { filter: string }) => {
  const [series, setSeries] = useState<any[]>([]);

  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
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

      const collectedByDay: Record<string, number> = {};
      daysOfWeek.forEach((day) => (collectedByDay[day] = 0));

      const startDate = getStartDate(filter);

      data
        ?.filter((item: any) => new Date(item.created_at) >= startDate)
        .forEach((item: any) => {
          const date = new Date(item.created_at);
          const day = daysOfWeek[date.getDay()];
          collectedByDay[day] += parseFloat(item.waste_vol) || 0;
        });

      setSeries([
        {
          name: "Collected",
          data: daysOfWeek.map((day) => collectedByDay[day]),
        },
      ]);
    };

    fetchData();
  }, [filter]);

  const chartOptions: ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: true },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "45%",
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ["transparent"] },
    xaxis: {
      categories: daysOfWeek,
      title: { text: "Day of Week" },
    },
    yaxis: {
      title: { text: "Waste Volume (kg)" },
      tickAmount: 5,  
      labels: {
        formatter: (val: number) => val.toFixed(0),
      },
      min: 0, // start at 0
    },

    fill: { opacity: 1 },
    tooltip: {
      y: {
        formatter: (val: number) => `${val.toFixed(2)} kg`,
      },
    },
    colors: ["#4CAF50"],
    legend: { position: "top" },
  };

  return (
    <div className="bg-white p-5 w-full rounded-md mt-2 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Waste Type Distribution</h1>
      <p className="text-lgray text-xs mb-3">
        Collected waste per day ({filter})
      </p>

      <div>
        <ReactApexChart
          options={chartOptions}
          series={series}
          type="bar"
          height={350}
        />
      </div>
    </div>
  );
};

export default WeeklyCollectionPerformance;
