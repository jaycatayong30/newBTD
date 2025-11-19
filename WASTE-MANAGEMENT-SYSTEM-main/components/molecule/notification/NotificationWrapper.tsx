import React from "react";
import Card from "@/components/atoms/Card";
const NotificationWrapper = ({ data }: any) => {
  return (
    <div className="grid grid-cols-4 mt-5 items-center gap-2 w-full">
      <Card
        title="Total Notifications"
        description="All notifications"
        value={data.length}
        icon="mdi:bell-outline"
        iconColor="text-blue"
      />
      <Card
        title="Unread"
        description="Require attention"
        value={data.filter((item: any) => !item.read).length}
        icon="mdi:bookmark-outline"
        iconColor="text-red"
        pStyle="text-red"
      />
      <Card
        title="Critical Alerts"
        description="Immediate action needed"
        value={
          data.filter((item: any) =>
            ["Critical", "High", "Medium", "Urgent"].includes(
              item.status.split("-")[0].trim()
            )
          ).length
        }
        icon="mdi:crosshairs-gps"
        iconColor="text-red"
        pStyle="text-red"
      />
      <Card
        title="Incident Reports"
        description="From field staff"
        value={
          data.filter((item: any) => ["Incident"].includes(item.type)).length
        }
        icon="mdi:information-outline"
        iconColor="text-vieolet-500"
        pStyle="text-vieolet-500"
      />
    </div>
  );
};

export default NotificationWrapper;
