import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";

import { GetAllTruckCompanyService } from "@/service/user-service/GET";
import { DeleteTruckService } from "@/service/route-service/DELETE";
import { handleConfirm } from "@/helper/general";

const TruckTableAdmin = ({
  refresh,
  search,
}: {
  refresh: boolean;
  search: string;
}) => {
  const { openAndCloseModal } = useModalOpener();
  const [trucks, setTrucks] = useState<any[]>([]);

  useEffect(() => {
    const GET = async () => {
      const stored: any = localStorage.getItem("role");
      const parsed = JSON.parse(stored);

      const trucks = await GetAllTruckCompanyService(parsed.name);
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

  console.log(trucks);

  const nameSlicer = (name: string) => {
    let returnedName = "";
    const slicedName = name.split(" ") || [];

    slicedName.map((item) => (returnedName += item.slice(0, 1)));

    return returnedName;
  };

  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async (id: string) => {
    const isConfirmed = handleConfirm();

    if (!isConfirmed) {
      return console.log("request canceled");
    }

    setIsLoading(true);
    const res = await DeleteTruckService(id);
    alert(res.status);
    setIsLoading(false);
    openAndCloseModal("");
  };

  return (
    <div className="bg-white p-5 w-full rounded-md mt-2 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Manage Truck</h1>
      <p className="text-lgray text-xs">
        See all assigned trucks and their respective drivers.
      </p>

      <div className="p-5">
        <div className="max-h-[600px] overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="text-dgray text-sm">
                <th className="text-start font-[400] pb-3">Assigned Driver</th>
                <th className="text-start font-[400] pb-3">
                  License & Experience
                </th>

                <th className="text-start font-[400] pb-3">Truck</th>
                <th className="text-start font-[400] pb-3">Route Assigned</th>
                <th className="text-start font-[400] pb-3">Maximum Capacity</th>
                <th className="text-start font-[400] pb-3">Contact</th>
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
                      ?.toLowerCase()
                      .includes(search.toLowerCase())
                  )
                  .map((route, index) => (
                    <tr key={index} className="border-b border-dgray/20">
                      {route?.assigned_driver ? (
                        <td className="py-4 leading-1 flex  items-center gap-2">
                          <div className="bg-orange/80 text-white w-8 h-8 flex items-center justify-center text-xs rounded-full">
                            {nameSlicer(route?.assigned_driver)}
                          </div>
                          <div>
                            <span className="text-dgray font-medium text-xs">
                              {route?.assigned_driver}
                            </span>
                            <br />
                            <span className="text-llgray font-medium text-xs">
                              {route?.employee_id}
                            </span>
                          </div>
                        </td>
                      ) : (
                        <td className="py-4 leading-1">
                          <span className="text-llgray font-medium text-xs">
                            No Driver Assigned
                          </span>
                        </td>
                      )}
                      {route?.assigned_driver ? (
                        <td className="py-4 leading-1">
                          <span className="text-dgray font-medium text-xs">
                            {route?.license_no}
                          </span>
                          <br />
                          <span className="text-llgray font-medium text-xs">
                            {route?.experience}
                          </span>
                        </td>
                      ) : (
                        <td className="py-4 leading-1">
                          <span className="text-llgray font-medium text-xs">
                            No Driver Assigned
                          </span>
                        </td>
                      )}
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
                        {route?.assigned_route?.length >= 0 ? (
                          <div className="flex items-center gap-1">
                            <Icon
                              icon="material-symbols:route"
                              className="text-lg"
                            />
                            <div>
                              {route?.assigned_route?.map(
                                (item: any, index: number) => (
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
                      {route?.assigned_driver ? (
                        <td className="text-dgray text-start text-xs py-4">
                          <div className="flex items-center gap-1">
                            <Icon icon="mdi:email" className="text-lg" />
                            {route?.driver_email}
                          </div>
                          <div className="flex items-center gap-1">
                            <Icon
                              icon="material-symbols:call"
                              className="text-lg"
                            />
                            {route?.driver_contact}
                          </div>
                        </td>
                      ) : (
                        <td className="py-4 leading-1">
                          <span className="text-llgray font-medium text-xs">
                            No Driver Assigned
                          </span>
                        </td>
                      )}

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
                              openAndCloseModal("view_truck_company", route)
                            }
                            icon="carbon:view"
                            className="text-lg cursor-pointer"
                          />
                          <Icon
                            onClick={() =>
                              openAndCloseModal("edit_truck_company", route)
                            }
                            icon="mdi:edit"
                            className="text-lg cursor-pointer"
                          />
                          <button
                            disabled={isLoading}
                            onClick={() => handleDelete(route.id)}
                          >
                            <Icon
                              icon="hugeicons:delete-02"
                              className="text-lg cursor-pointer"
                            />
                          </button>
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

export default TruckTableAdmin;
