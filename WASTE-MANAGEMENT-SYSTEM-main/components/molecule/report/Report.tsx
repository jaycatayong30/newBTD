import React from "react";
import Card from "@/components/atoms/Card";
const Report = ({data} : any) => {
  return (
    <div className="grid grid-cols-4 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Reports"
        description="All time"
        value={data.length}
        icon="mdi:list-status"
        iconColor="text-red"
        pStyle="text-red"
      />
      <Card
        title="Pending"
        description="Awaiting assignment"
        value={data.filter((report : any) => report.status == "Pending").length}
        icon="mdi:clock-alert-outline"
        iconColor="text-orange"
        pStyle="text-orange"
      />
      <Card
        title="In Progress"
        description="Being resolved"
        value={data.filter((report : any) => report.status == "In Progress").length}
       icon="mdi:progress-clock"
        iconColor="text-blue"
        pStyle="text-blue"
      />
      <Card
        title="Resolved"
        description="Successfully completed"
        value={data.filter((report : any) => report.status == "Resolved").length}
       icon="mdi:check-circle-outline"
        iconColor="text-blue"
        pStyle="text-green"
      />
    </div>
  );
};

export default Report;
