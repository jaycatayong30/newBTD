"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import supabase from "@/hooks/supabase";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const MonthlyWasteVolumeTrend = ({ filter }: any) => {
  const [wasteData, setWasteData] = useState<any[]>([]);
  const [monthlyData, setMonthlyData] = useState<number[]>(Array(12).fill(0));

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

  // Group waste by month
  useEffect(() => {
    if (!wasteData.length) return;

    const monthlyTotals = Array(12).fill(0); // Jan-Dec
    wasteData.forEach((item) => {
      const date = new Date(item.created_at);
      const month = date.getMonth(); // 0 = Jan
      const vol = parseFloat(item.waste_vol) || 0;
      monthlyTotals[month] += vol;
    });

    setMonthlyData(monthlyTotals);
  }, [wasteData]);

  const options: ApexOptions = {
    chart: {
      type: "area",
      toolbar: { show: true },
      zoom: { enabled: false },
    },
    stroke: {
      curve: "smooth",
      width: 2,
      colors: ["#2563eb"], // blue-600
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 90, 100],
        colorStops: [],
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      labels: { style: { colors: "#6b7280" } }, // gray-500
      axisBorder: { show: false },
      axisTicks: { show: false },
    },

    yaxis: {
      title: { text: "Waste Volume (kg)" },
      tickAmount: 5,
      labels: {
        formatter: (val: number) => val.toFixed(0),
      },
      min: 0, // start at 0
    },
    grid: {
      borderColor: "#e5e7eb", // gray-200
    },
    tooltip: {
      theme: "light",
    },
  };

  const series = [
    {
      name: "Waste Volume",
      data: monthlyData,  
    },
  ];

  return (
    <div className="bg-white p-5 w-full rounded-md mt-3 border-dgray/20 border">
      <div>
        <h1 className="font-semibold text-xl">Monthly Waste Volume Trends</h1>
        <p className="text-lgray text-xs">
          Waste generation patterns over time
        </p>
      </div>

      <div className="h-72 mt-5">
        <ReactApexChart
          options={options}
          series={series}
          type="area"
          height={"100%"}
        />
      </div>
    </div>
  );
};

export default MonthlyWasteVolumeTrend;
