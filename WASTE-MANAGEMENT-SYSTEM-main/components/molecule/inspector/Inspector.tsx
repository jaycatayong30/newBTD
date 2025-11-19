import React, { useEffect, useState } from "react";
import Card from "@/components/atoms/Card";
import supabase from "@/hooks/supabase";
const Inspector = () => {
  const [data, setData] = useState<any>([]);
  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("status, isPending")
        .eq("position", "inspector");
      if (error) {
        console.log(error);
      }
      setData(data);
    };

    GET();
  }, []);
  return (
    <div className="grid grid-cols-2 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Inspectors"
        description="Total inspectors"
        value={data.length}
        icon="mdi:path-outline"
        iconColor="text-blue"
      />
      <Card
        title="Pending Inspector"
        description="Pending inspector"
        value={data.filter((route: any) => route.isPending).length}
        icon="mdi:check-circle-outline"
        iconColor="text-green"
        pStyle="text-green"
      />
    
    </div>
  );
};

export default Inspector;
