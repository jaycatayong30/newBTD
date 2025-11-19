import React, { useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";

const Drivers = () => {

   const [data, setData] = useState<any>([]);
    
  
     useEffect(() => {
      
      const GET = async () => {
        const { data: staff, error } = await supabase
          .from("users")
          .select("status")
          .eq("position", "driver");
  
        if (error) {
          console.log(error);
        } else {
          setData(staff);
        }
      };

  
      GET();
      
  
         const channel = supabase
        .channel("users-realtime")
        .on(
          "postgres_changes",
          {
            event: "*",  
            schema: "public",
            table: "users",
            filter: "position=eq.driver",  
          },
          (payload : any) => {
          setData([...payload.old,  ...payload.new]);   
          }
        )
        .subscribe();
    
      return () => {
        supabase.removeChannel(channel);
      };
  
       
    
    }, []);
  return (
    <div className="grid grid-cols-2 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Drivers"
        description="Truck drivers"
        value={data.length}
        icon="mdi:user-group-outline"
        iconColor="text-blue"
      />
      <Card
        title="Active Drivers"
        description="Currently working"
        value={data.filter((user: any) => user.status === "Active").length}
       icon="mdi:truck-delivery-outline"
        iconColor="text-blue"
      />
     
    </div>
  );
};

export default Drivers;
