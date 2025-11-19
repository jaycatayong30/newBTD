"use client";
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import supabase from "@/hooks/supabase";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const WasteComposition = ({ filter }: { filter: string }) => {
   
  const [wasteDatas, setWasteData] = useState<any>([]);

  const [waste, setWaste] = useState<any>({
    organic: "0",
    residual: "0",
    recyclable: "0",
    hazardous: "0",
    electronic: "0",
    non_recyclable: "0",
  });

  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("waste_composition")
        .select("waste, created_at")
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (error) {
        console.error("Error fetching latest waste data:", error);
        return;
      }

      if (data && data.waste) {
        setWaste(data.waste);
      }
    };

    const GETAll = async () => {
      const { data, error } = await supabase
        .from("waste_composition")
        .select("waste, created_at");

      if (error) {
        console.error("Error fetching all waste data:", error);
        return;
      }

      if (data) {
        
        const grouped: any = {};

        data.forEach((item) => {
          const date = new Date(item.created_at);
          const month = date.toLocaleString("default", { month: "long" });

          if (!grouped[month]) {
            grouped[month] = [];
          }
          grouped[month].push(item.waste);
        });

        setWasteData(grouped);
      }
    };

    GETAll();
    GET();
  }, []);

 

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: "donut",
    },
    labels: [
      "Organic",
      "Residual",
      "Recyclable",
      "Hazardous",
      "Electronic",
      "Non-Recyclable",
    ],
    legend: {
      position: "bottom",
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number) => `${val.toFixed(1)}%`,
    },
    colors: ["#22c55e", "#dc2626", "#facc15", "#6b7280", "#3b82f6", "#9ca3af"],
    tooltip: {
      y: {
        formatter: (val: number) => `${val} tons`,
      },
    },
  };

  return (
    <div className="bg-white p-6 w-full h-full rounded-md border-dgray/20 border">
      <h1 className="font-semibold text-xl">Waste Type Distribution</h1>
      <p className="text-lgray text-xs mb-3">
        Breakdown by type ({filter})
      </p>
      <div className="h-[341px] flex justify-center mt-5 w-full">
        <ReactApexChart
          options={options}
          series={
            waste
              ? Object.values(waste).map((val) => Number(val))
              : [0, 0, 0, 0, 0, 0]
          }
          type="donut"
          height={"100%"}
          width={"120%"}
        />
      </div>
    </div>
  );
};

export default WasteComposition;
