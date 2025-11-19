import React from "react";
import { Icon } from "@iconify/react";
const RecentAlertCard = ({ data }: { data: { title: string, barangay : string, time : string, severity : string } }) => {

    const typeDeterminer = () => {
      if (data.severity == "Critical") {
        return [
            "mdi:alert-circle-outline",
            "bg-red/10 border border-red/70",
            "text-red",
            "bg-red text-white"
        ]
      } else if (data.severity == "Warning") {
         return [
            "mdi:clock-alert-outline",
            "bg-yellow-500/10 border border-yellow-500/70",
            "text-yellow-500",
            "bg-yellow-500/20 text-brown-500"
        ]
      } else {
        return [
            "mdi:check-circle-outline",
            "bg-blue/10 border border-blue/70",
            "text-green",
            "bg-blue text-white"
        ]
      }
    }

    const type = typeDeterminer()

    return (
    <div className={`${type[1]} flex items-center p-3 rounded-sm justify-between`}>
      <div className="flex items-center gap-2">
        <Icon icon={type[0]} className={`text-lg ${type[2]}`} />
        <div>
          <h1 className="text-sm font-medium">{data.title}</h1>
          <p className="text-xs text-dgray">{data.barangay} - {data.time}</p>
        </div>
      </div>

      <div className={`${type[3]} text-xs px-4 py-1 rounded-full`}>
        {data.severity}
      </div>
    </div>
  );
};

export default RecentAlertCard;
