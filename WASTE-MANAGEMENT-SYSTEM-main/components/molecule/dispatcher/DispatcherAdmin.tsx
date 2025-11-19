import React, { useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";
const DispatcherAdmin = () => {
  const [routes, setRoutes] = useState<any>([]);
  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase.from("routes").select("*");

      if (error) {
        console.log(error);
      }

      setRoutes(data);
    };
    GET();
  }, []);

  return (
    <div className="grid grid-cols-2 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Unassigned Routes"
        description="Active collection routes"
        value={routes.filter((route: any) => route.status == "Not Assigned").length}
        icon="mdi:clock-outline"
        iconColor="text-blue"
      />
      <Card
        title="Active Routes"
        description="Currently operational"
        value={routes.filter((route: any) => route.status == "Assigned").length}
        icon="mdi:check-circle-outline"
        iconColor="text-green"
        pStyle="text-green"
      />
    </div>
  );
};

export default DispatcherAdmin;
