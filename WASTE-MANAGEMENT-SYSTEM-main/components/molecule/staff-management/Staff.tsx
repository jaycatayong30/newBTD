import React, { useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";
 
const Staff = () => {
  const [data, setData] = useState<any>({
    totalStaff: [],
    reports: [],
  });
  

   useEffect(() => {
    
    const GET = async () => {
      const { data: staff, error } = await supabase
        .from("users")
        .select("status")
        .eq("position", "barangay-staff");

      if (error) {
        console.log(error);
      } else {
        setData((prevData: any) => ({ ...prevData, totalStaff: staff }));
      }
    };

    const GetReport = async () => {
      const { data: reports, error } = await supabase
        .from("reports")
        .select("id")
        

      if (error) {
        console.log(error);
      } else {
        setData((prevData: any) => ({ ...prevData, reports: reports }));
      }
    };

    GET();
    GetReport()

       const channel = supabase
      .channel("users-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",  
          schema: "public",
          table: "users",
          filter: "position=eq.barangay-staff",  
        },
        (payload) => {
         setData((prevData: any) => ({ ...prevData, totalStaff: [ payload.new] }));
        }
      )
      .subscribe();
  
    return () => {
      supabase.removeChannel(channel);
    };

     
  
  }, []);

  return (
    <div className="grid grid-cols-3 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Staff"
        description="Total number of Staff"
        value={data.totalStaff?.length}
        icon="mdi:user-group-outline"
        iconColor="text-blue"
      />
      <Card
        title="Active Staff"
        description="Currently working"
        value={
          data?.totalStaff?.filter((staff: any) => staff.status == "Active")
            .length
        }
        icon="mdi:user-check-outline"
        iconColor="text-green"
        pStyle="text-green"
      />
      <Card
        title="Reports This Month"
        description="Total submissions"
        value={data?.reports?.length}
        icon="mdi:chart-donut-variant"
        iconColor="text-violet-500"
      />
    </div>
  );
};

export default Staff;
