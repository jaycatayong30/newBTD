import React, { useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";
const TruckCompany = () => {
  const [data, setData] = useState<any>([]);
  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("status")
        .eq("position", "truck-company");

        if (error) {
          console.log(error);
        } else {
          setData(data);
        }
    };
    GET();
  }, []);
  return (
    <div className="grid grid-cols-2 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Truck Company"
        description="Active collection routes"
        value={data.length}
        icon="mdi:path-outline"
        iconColor="text-blue"
      />
      <Card
        title="Active Truck Company"
        description="Currently operational"
        value={data.filter((route: any) => route.status == "Active").length}
        icon="mdi:check-circle-outline"
        iconColor="text-green"
        pStyle="text-green"
      />
     
      
    </div>
  );
};

export default TruckCompany;
