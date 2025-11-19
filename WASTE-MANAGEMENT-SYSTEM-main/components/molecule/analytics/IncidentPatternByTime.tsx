"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import supabase from "@/hooks/supabase";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const IncidentPatternByTime = ({ filter }: any) => {
  const [incidentData, setIncidentData] = useState<any[]>([]);
  const [hourlyData, setHourlyData] = useState<number[]>(Array(24).fill(0));

  useEffect(() => {
    const GET = async () => {
      let days = parseInt(filter) || 7;
      const fromDate = new Date();
      fromDate.setDate(fromDate.getDate() - days);

      const { data, error } = await supabase
        .from("reports")
        .select("created_at")
        .gte("created_at", fromDate.toISOString());

      if (error) {
        console.log(error);
      }
      if (data) {
        setIncidentData(data);
      }
    };
    GET();
  }, [filter]);

  
  useEffect(() => {
    if (!incidentData.length) return;

    const hourlyTotals = Array(24).fill(0);
    incidentData.forEach((item) => {
      const date = new Date(item.created_at);
      const hour = date.getHours(); 
      hourlyTotals[hour] += 1; 
    });

    setHourlyData(hourlyTotals);
  }, [incidentData]);

  const options: ApexOptions = {
    chart: {
      type: "line",
      toolbar: { show: true },
      zoom: { enabled: false },
    },
    stroke: {
      curve: "smooth",
      width: 3,
      colors: ["#dc2626"], 
    },
    markers: {
      size: 5,
      colors: ["#fff"],
      strokeColors: "#dc2626",
      strokeWidth: 2,
      hover: { size: 7 },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: [
        "12AM", "1AM", "2AM", "3AM", "4AM", "5AM",
        "6AM", "7AM", "8AM", "9AM", "10AM", "11AM",
        "12PM", "1PM", "2PM", "3PM", "4PM", "5PM",
        "6PM", "7PM", "8PM", "9PM", "10PM", "11PM",
      ],
      labels: { style: { colors: "#6b7280" } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      title: { text: "Incidents" }, 
      labels: { style: { colors: "#6b7280" } },
    },
    grid: { borderColor: "#e5e7eb" },
    tooltip: { theme: "light" },
  };

  const series = [
    {
      name: "Incidents",
      data: hourlyData, 
    },
  ];

  return (
    <div className="bg-white p-5 w-full rounded-md mt-3 border-dgray/20 border">
      <div>
        <h1 className="font-semibold text-xl">Incident Patterns by Time</h1>
        <p className="text-lgray text-xs">When incidents are most likely to occur</p>
      </div>

      <div className="h-72 mt-5">
        <ReactApexChart
          options={options}
          series={series}
          type="line"
          height={"100%"}
        />
      </div>
    </div>
  );
};

export default IncidentPatternByTime;
