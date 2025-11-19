import React, { use, useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";

const TruckCompanyAdmin = () => {
    const [truckData, setTruckData] = useState<any>([]);
  useEffect(() => {
     const GET = async () => {
      const name = JSON.parse( localStorage.getItem("role") || "{}").name;
     
       
      const {data, error } = await supabase
       .from("trucks")
       .select("status")
       .eq("truck_company", name)

       if (error) {
        console.log(error);
       }

       setTruckData(data);
     }

     GET();
  }, []);

  return (
    <div className="grid grid-cols-3 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Truck"
        description="Truck trucks"
        value={truckData.length}
        icon="mdi:truck-delivery-outline"
        iconColor="text-blue"
      />
      <Card
        title="Assigned Truck"
        description="Currently working"
        value={truckData.filter((item: any) => item.status === "Assigned").length}
       icon="mdi:truck-delivery-outline"
        iconColor="text-blue"
      />
      <Card
        title="Maintenance"
        description="Temporarily unavailable"
         value={truckData.filter((item: any) => item.status === "Maintenance").length}
       icon="mdi:user-group-outline"
        iconColor="text-yellow-500"
        pStyle="text-yellow-500"
      />
    </div>
  );
};

export default TruckCompanyAdmin;
