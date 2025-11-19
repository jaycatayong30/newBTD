import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import { TruckType } from "@/constant/general";
import { GetAllTrucksService } from "@/service/user-service/GET";
import { exportToCSV } from "@/helper/general";
const TruckTable = ({
  refresh,
  search,
}: {
  refresh: boolean;
  search: string;
}) => {
  const { openAndCloseModal } = useModalOpener();
  const [trucks, setTrucks] = useState<TruckType[]>([]);

  useEffect(() => {
    const GET = async () => {
      const trucks = await GetAllTrucksService();
      setTrucks(trucks);
    };

    GET();

    return () => {
      console.log("Cleaning up trucks");
    };
  }, [refresh]);

  const colorDeterminer = (status: string) => {
    if (status == "Assigned") {
      return "text-green bg-green/20 border border-green w-fit h-fit px-2  rounded-full";
    } else if (status == "Not Assigned") {
      return "text-red bg-red/20 border border-red w-fit h-fit px-2  rounded-full";
    } else {
      return "text-red bg-red/20 border border-red w-fit h-fit px-2  rounded-full";
    }
  };

  return (
    <div className="bg-white p-5 w-full rounded-md mt-2 border-dgray/20 border">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">Truck List</h1>
          <p className="text-lgray text-xs">
            See all assigned trucks and their respective drivers.
          </p>
        </div>

        <button
          onClick={() => exportToCSV(trucks, "trucks")}
          className="bg-blue text-white py-1 text-xs px-4 rounded-sm"
        >
          Export
        </button>
      </div>

      <div className="p-5">
        <div className="max-h-[600px] overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="text-dgray text-sm">
                <th className="text-start font-[400] pb-3">Truck</th>
                <th className="text-start font-[400] pb-3">Route Assigned</th>
                <th className="text-start font-[400] pb-3">Maximum Capacity</th>

                <th className="text-start font-[400] pb-3">Truck Company</th>
                <th className="text-start font-[400] pb-3">Status</th>
                <th className="text-start font-[400] pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {trucks.length > 0 &&
                trucks
                  .filter((route) =>
                    route?.truck_model
                      .toLowerCase()
                      .includes(search.toLowerCase())
                  )
                  .map((route, index) => (
                    <tr key={index} className="border-b border-dgray/20">
                      <td className="text-dgray text-start text-xs py-4">
                        <div className="flex items-center gap-1">
                          <Icon icon="mdi:truck" className="text-lg" />
                          {route?.truck_model}
                        </div>
                        <div className="flex items-center gap-1">
                          <Icon
                            icon="lsicon:number-outline"
                            className="text-lg"
                          />
                          {route?.plate_no}
                        </div>
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        {route?.assigned_route?.length <= 0 ? (
                          <div className="flex items-center gap-1">
                            <Icon
                              icon="material-symbols:route"
                              className="text-lg"
                            />
                            <div>
                              {route?.assigned_route?.map(
                                (
                                  item: { name: string; pin_point: [string] },
                                  index
                                ) => (
                                  <p key={index}>{item.name}</p>
                                )
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="text-llgray font-medium text-xs">
                            No Route Assigned
                          </span>
                        )}
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        <div className="flex items-center gap-1">
                          <Icon icon="mdi:weight" className="text-lg" />
                          {route?.max_capacity}
                        </div>
                      </td>

                      <td className="py-4 leading-1">
                        <span className="text-llgray font-medium text-xs">
                          {route?.truck_company}
                        </span>
                      </td>

                      <td className={`text-dgray text-start text-xs py-4`}>
                        <span className={colorDeterminer(route.status)}>
                          {route.status}
                        </span>
                      </td>
                      <td className="text-dgray text-center text-xs">
                        <div className="flex items-center gap-2 justify-start">
                          <Icon
                            onClick={() =>
                              openAndCloseModal("view_truck_management", route)
                            }
                            icon="carbon:view"
                            className="text-lg cursor-pointer"
                          />
                          <Icon
                            onClick={() =>
                              openAndCloseModal(
                                "warning_truck_management",
                                route
                              )
                            }
                            icon="mdi:warning"
                            className="text-lg cursor-pointer"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TruckTable;
