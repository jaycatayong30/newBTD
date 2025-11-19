import React, { useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";

const TruckCompanyDriverAdmin = () => {
    const [truckData, setTruckData] = useState<any>([]);
  useEffect(() => {
     const GET = async () => {
        const {data, error } = await supabase.from("users")
        .select("status")
        .eq("position", "driver")
        .eq("truck_company", JSON.parse(localStorage.getItem("role") || "{}").name  )
      
      
        if (error) {
          console.log(error);
        }

        setTruckData(data);
       }
     GET();

  },[])
  return (
    <div className="grid grid-cols-3 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Drivers"
        description="Truck trucks"
        value={truckData.length}
        icon="mdi:truck-delivery-outline"
        iconColor="text-blue"
      />
      <Card
        title="Active Drivers"
        description="Currently working"
        value={truckData.filter((driver: any) => driver.status === "Active").length}
       icon="mdi:truck-delivery-outline"
        iconColor="text-blue"
      />
      <Card
        title="On leave"
        description="Temporarily unavailable"
        value={truckData.filter((driver: any) => driver.status === "On Leave").length}
       icon="mdi:user-group-outline"
        iconColor="text-yellow-500"
        pStyle="text-yellow-500"
      />
    </div>
  );
};

export default TruckCompanyDriverAdmin;
