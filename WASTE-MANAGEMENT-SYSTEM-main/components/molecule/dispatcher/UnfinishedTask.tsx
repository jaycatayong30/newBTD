import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import { exportToCSV, handleConfirm, toast } from "@/helper/general";
import supabase from "@/hooks/supabase";

const UnfinshedTask = ({ refresh }: { refresh: boolean }) => {
  const { openAndCloseModal } = useModalOpener();
  const [routes, setRoutes] = useState<any[]>([]);

  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("waste")
        .select(
          "id, created_at, waste_vol, truck, driver, route, time, finished_time, status, start_time, inspector, barangay"
        )
        .eq("status", "Unfinished");

      if (error) {
        console.log(error);
        return;
      }

      setRoutes(data || []);
    };

    GET();

    return () => {
      console.log("Cleaning up UnfinishedTask component");
    };
  }, [refresh]);

  const colorDeterminer = (percentage: string, status: string) => {
    const percentageValue = parseInt(percentage.replace("%", ""));
    if (
      status === "Assigned" ||
      (percentageValue <= 100 && percentageValue >= 88)
    ) {
      return "text-green bg-green/20 border border-green w-fit h-fit px-2 rounded-full";
    } else if (
      (percentageValue >= 79 && percentageValue <= 88) ||
      status === "Maintenance"
    ) {
      return "text-orange bg-orange/20 border border-orange w-fit h-fit px-2 rounded-full";
    } else {
      return "text-red bg-red/20 border border-red w-fit h-fit px-2 rounded-full";
    }
  };

  const handleUpdate = async (id: any) => {
    const isConfirm = handleConfirm();

    if (!isConfirm) return;

    const { error } = await supabase
      .from("waste")
      .update({ status: "Completed" })
      .eq("id", id);

    if (error) {
      console.log(error);
      return;
    }
    toast("Route marked as completed.");
  };

  return (
    <div className="bg-white p-5 w-full rounded-md mt-10 border-dgray/20 border">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">Unfinished Routes</h1>
          <p className="text-lgray text-xs">
            Monitor all unfinished collection routes
          </p>
        </div>
       <div className="flex items-center gap-3">
          <button
          onClick={() => exportToCSV(routes, "unfinished-route-list")}
          className="bg-blue text-white py-1 text-xs px-4 rounded-sm"
        >
          Export
        </button>

         <button
          onClick={() => openAndCloseModal("create_route_for_unfinished")}
          className="bg-green text-white py-1 text-xs px-4 rounded-sm"
        >
          Create Route
        </button>
       </div>
      </div>

      <div className="p-5">
        <div className="max-h-[400px] overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="text-dgray text-sm">
                <th className="text-start font-[400] pb-3">Route</th>
                <th className="text-start font-[400] pb-3">Driver</th>
                <th className="text-start font-[400] pb-3">Truck</th>
                <th className="text-start font-[400] pb-3">Schedule</th>
                <th className="text-start font-[400] pb-3">Start</th>
                <th className="text-start font-[400] pb-3">Waste Volume</th>
                <th className="text-start font-[400] pb-3">Status</th>
                <th className="text-start font-[400] pb-3">Inspector</th>
                <th className="text-start font-[400] pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {routes.length > 0 ? (
                routes.map((route: any, index: number) => (
                  <tr key={index} className="border-b border-dgray/20">
                    <td className="py-4 leading-1">
                      <span className="text-dgray font-medium text-xs">
                        {route?.route || "No data"}
                      </span>
                      <br />
                      <span className="text-llgray font-medium text-xs">
                        {route?.barangay || "No barangay"}
                      </span>
                    </td>

                    <td className="text-dgray text-start text-xs py-4">
                      <div className="flex items-center gap-1">
                        <Icon
                          icon="material-symbols:account-circle"
                          className="text-lg"
                        />
                        {route?.driver || "No driver"}
                      </div>
                    </td>

                    <td className="text-dgray text-start text-xs py-4">
                      <div className="flex items-center gap-1">
                        <Icon
                          icon="material-symbols:local-shipping"
                          className="text-lg"
                        />
                        {route?.truck || "No truck"}
                      </div>
                    </td>

                    <td className="py-4 leading-1">
                      <div className="flex flex-col text-xs text-dgray">
                        <span>Start: {route?.time.start || "N/A"}</span>
                        <span>End: {route?.time.end || "N/A"}</span>
                      </div>
                    </td>

                    <td className="py-4 leading-1">
                      <div className="flex flex-col text-xs text-dgray">
                        <span>Start: {route?.start_time || "N/A"}</span>
                        <span>End: {route?.finished_time || "N/A"}</span>
                      </div>
                    </td>

                    <td className="text-dgray text-start text-xs py-4">
                      {route?.waste_vol ? (
                        <span className="text-dgray">
                          {route?.waste_vol} kg
                        </span>
                      ) : (
                        <span>No data</span>
                      )}
                    </td>

                    <td className="text-dgray text-start text-xs py-4">
                      <span className={`${colorDeterminer("", route?.status)}`}>
                        {route?.status || "No status"}
                      </span>
                    </td>

                    <td className="text-dgray text-start text-xs py-4">
                      {route?.inspector ? (
                        <span className="text-dgray">{route?.inspector}</span>
                      ) : (
                        <span>No data</span>
                      )}
                    </td>

                    <td className="text-dgray text-center text-xs">
                      <div className="flex items-center gap-2 justify-start">
                        <Icon
                          onClick={() =>
                            handleUpdate(route.id)
                          }
                          icon="material-symbols:check"
                          className="text-lg cursor-pointer"
                        />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="text-center text-lgray py-5 text-sm"
                  >
                    No unfinished routes found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UnfinshedTask;
