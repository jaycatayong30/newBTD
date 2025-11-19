import React, { useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";

const CardWrapper = () => {
  const dateFormatter = (date: any) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  const [trucks, setTrucks] = useState<any>(0);
  const [collections, setCollections] = useState<any>(0);
  const [incidents, setIncidents] = useState<any>(0);
  useEffect(() => {
    const getTrucks = async () => {
      const { data, error } = await supabase
        .from("trucks")
        .select("status")
        .eq("status", "Assigned");
      if (error) {
        console.log(error);
      }
      setTrucks(data?.length);
    };

    const getWasteCollection = async () => {
      const { data, error } = await supabase.from("waste").select("created_at");

      if (error) {
        console.log(error);
      }

      setCollections(
        data?.filter((item: any) => {
          const date = new Date(item.created_at);
          return dateFormatter(date) == dateFormatter(new Date());
        }).length
      );
    };

    const getIncidentCollection = async () => {
      const { data, error } = await supabase
        .from("reports")
        .select("created_at");

      if (error) {
        console.log(error);
      }

      setIncidents(
        data?.filter((item: any) => {
          const date = new Date(item.created_at);
          return dateFormatter(date) == dateFormatter(new Date());
        }).length
      );
    };
    getTrucks();
    getIncidentCollection();
    getWasteCollection();
  }, []);

  return (
    <div className="grid grid-cols-3 mt-5 items-center gap-2 w-full">
      <Card
        title="Active Trucks"
        description="assigned trucks"
        value={trucks}
        icon="mdi:truck-delivery-outline"
        iconColor="text-blue"
      />
      <Card
        title="Collections Today"
        description="collections made today"
        value={collections}
        icon="mdi:check-circle-outline"
        iconColor="text-green"
      />

      <Card
        title="Incidents Today"
        description="reported incidents today"
        value={incidents}
        icon="mdi:alert-circle-outline"
        iconColor="text-red"
      />
    </div>
  );
};

export default CardWrapper;
