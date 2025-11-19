"use client";
import React, { useMemo } from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const EmergencyAnalytics = ({ data }: any) => {

  const { categories, counts } = useMemo(() => {
    const grouped: Record<string, number> = {};

    data?.forEach((item: any) => {
      const date = new Date(item.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });

      grouped[date] = (grouped[date] || 0) + 1;
    });

    return {
      categories: Object.keys(grouped), 
      counts: Object.values(grouped),   
    };
  }, [data]);

  const series = [
    {
      name: "Emergency Incidents",
      data: counts,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "line",
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    xaxis: {
      categories: categories,
      title: { text: "Date" },
    },
    yaxis: {
      title: { text: "Number of Incidents" },
      min: 0,
      forceNiceScale: true,
    },
    markers: {
      size: 5,
    },
    colors: ["#EF4444"], 
  };

  return (
    <div className="bg-white rounded-md w-full mt-5 border-dgray/20 border p-7">
      <div>
        <h1 className="font-semibold text-xl">Emergency Analytics</h1>
        <p className="text-lgray text-xs">
          Trends and patterns in emergency incidents
        </p>
      </div>

      <div className="mt-5">
        <ReactApexChart
          options={options}
          series={series}
          type="line"
          height={450}
        />
      </div>
    </div>
  );
};

export default EmergencyAnalytics;
