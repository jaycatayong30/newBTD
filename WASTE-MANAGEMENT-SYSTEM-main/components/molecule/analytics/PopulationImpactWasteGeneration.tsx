"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import { barangays_pinpoint } from "@/helper/constants";
import supabase from "@/hooks/supabase";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const PopulationImpactWasteGeneration = () => {
  const [wasteData, setWasteData] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);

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

  useEffect(() => {
    if (wasteData.length > 0) {
      const computedData = barangays_pinpoint.map((barangay) => {
        const totalKg = wasteData
          .filter((w) => w.barangay === barangay.name)
          .reduce((acc, curr) => acc + (parseFloat(curr.waste_vol) || 0), 0);

        return {
          x: barangay.population,      // numeric axis
          y: totalKg / 1000,           // tons
          barangay: barangay.name,     // store custom field
        };
      });

      setChartData(computedData);
    }
  }, [wasteData]);

  const chartOptions: ApexOptions = {
    chart: {
      type: "scatter",
      height: 350,
      zoom: { enabled: true, type: "xy" },
    },
    xaxis: {
      title: { text: "Population" },
      labels: { formatter: (val) => `${Number(val).toLocaleString()}` },
    },
    yaxis: {
      title: { text: "Waste Volume (tons)" },
    },
    markers: { size: 6 },
    tooltip: {
      custom: ({ seriesIndex, dataPointIndex, w }) => {
       
        const point =
          w.globals.initialSeries[seriesIndex].data[dataPointIndex];

        return `
          <div style="padding:6px">
            <strong>${point.barangay}</strong><br/>
            Population: ${point.x.toLocaleString()}<br/>
            Waste: ${point.y.toFixed(2)} tons
          </div>
        `;
      },
    },
  };

  const series = [{ name: "Barangays", data: chartData }];

  return (
    <div className="bg-white p-5 w-full rounded-md mt-3 border-dgray/20 border">
      <div>
        <h1 className="font-semibold text-xl">
          Population vs Waste Volume Correlation
        </h1>
        <p className="text-lgray text-xs">
          Scatter plot showing relationship between population and waste generation
        </p>
      </div>

      <div className="mt-5">
        <ReactApexChart
          options={chartOptions}
          series={series}
          type="scatter"
          height={350}
        />
      </div>
    </div>
  );
};

export default PopulationImpactWasteGeneration;
