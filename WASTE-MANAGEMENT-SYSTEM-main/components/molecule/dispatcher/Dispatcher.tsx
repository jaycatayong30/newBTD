import React, { useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";
const Displatcher = () => {
  const [data, setData] = useState<any>([]);
  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
      .from("users")
      .select("status, isPending")
      .eq("position", "dispatcher");

    if (error) {
      console.log(error);
    } else {
      setData(data);
    }
    };

    GET();
  }, []);

  return (
    <div className="grid grid-cols-3 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Dispatchers"
        description="Total dispatchers"
        value={data.length}
        icon="mdi:path-outline"
        iconColor="text-blue"
      />
      <Card
        title="Active Dispatchers"
        description="dispatcher currently active"
        value={data.filter((user: any) => user.status == "Active").length}
        icon="mdi:check-circle-outline"
        iconColor="text-green"
        pStyle="text-green"
      />
      <Card
        title="Pending Dispatchers"
        description="Awaiting approval"
        value={data.filter((user: any) => user.isPending).length}
        icon="ph:map-trifold-bold"
        iconColor="text-green"
        pStyle="text-green"
      />
   
    </div>
  );
};

export default Displatcher;
