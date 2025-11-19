import React, { useMemo } from "react";
import Card from "@/components/atoms/Card";

const EmergencyWrapper = ({ data }: any) => {
  const { activeEmergenciesCount, uniqueEmergencyTypes } = useMemo(() => {
    let activeEmergenciesCount = 0;
    const emergencyTypes = new Set<string>();

    data?.forEach((item: any) => {
     
      if (!item.isResolved) {
        activeEmergenciesCount++;
      }

       
      if (item.incident) {
        emergencyTypes.add(item.incident);
      }
    });

    return {
      activeEmergenciesCount,
      uniqueEmergencyTypes: Array.from(emergencyTypes),
    };
  }, [data]);

  return (
    <div className="grid grid-cols-3 mt-5 items-center gap-2 w-full">
      <Card
        title="Active Emergencies"
        description="Requires immediate attention"
        value={activeEmergenciesCount.toString()}
        icon="mdi:alert-circle-outline"
        iconColor="text-red"
        pStyle="text-red"
      />

      <Card
        title="Resolved Emergencies"
        description="Successfully completed"
        value={data.filter((item: any) => item.isResolved).length.toString()}
        icon="mdi:alert-circle-outline"
        iconColor="text-green"
        pStyle="text-green"
      />

      <Card
        title="Emergency Types"
        description={`Unique types: ${uniqueEmergencyTypes.join(", ")}`}
        value={uniqueEmergencyTypes.length.toString()}
        icon="mdi:chart-donut-variant"
        iconColor="text-blue"
      />
    </div>
  );
};

export default EmergencyWrapper;
