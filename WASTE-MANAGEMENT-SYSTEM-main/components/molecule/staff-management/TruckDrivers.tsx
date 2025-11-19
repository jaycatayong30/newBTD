import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import { UserType } from "@/constant/general";
import { GetAllDriverService } from "@/service/user-service/GET";
import { exportToCSV, handleConfirm, toast } from "@/helper/general";
import supabase from "@/hooks/supabase";

const TruckDrivers = ({
  refresh,
  search,
}: {
  refresh: boolean;
  search: string;
}) => {
  const { openAndCloseModal } = useModalOpener();
  const [driver, setDriver] = useState<any>([]);

  useEffect(() => {
    const GET = async () => {
      const stored = localStorage.getItem("role");
      const role = stored ? JSON.parse(stored) : null;
    
      if (role.truck_company) {
        const { data } = await supabase
          .from("users")
          .select("*")
          .eq("isPending", false)
          .eq("position", "driver")
          .eq("truck_company", role.truck_company);
           setDriver(data);
        return
      }

      const { data } = await supabase
          .from("users")
          .select("*")
          .eq("isPending", false)
          .eq("position", "driver")
        setDriver(data);
        console.log(data)
    };

    GET();

    return () => {
      console.log("Cleaning up driver");
    };
  }, [refresh]);

  const colorDeterminer = (percentage: string, status: string) => {
    const percentageValue = parseInt(percentage.replace("%", ""));
    if (percentageValue >= 89 || status == "Active") {
      return "text-green bg-green/20 border border-green w-fit h-fit px-2 rounded-full";
    } else if (
      (percentageValue >= 79 && percentageValue <= 88) ||
      status == "Offline" ||
      status == "Maintenance"
    ) {
      return "text-orange bg-orange/20 border border-orange w-fit h-fit px-2 rounded-full";
    } else {
      return "text-red bg-red/20 border border-red w-fit h-fit px-2 rounded-full";
    }
  };

  const nameSlicer = (name: string) => {
    let returnedName = "";
    const slicedName = name.split(" ");
    slicedName.map((item) => (returnedName += item.slice(0, 1)));
    return returnedName;
  };

  const handleSuspend = async (data: any) => {
    const isConfirm = handleConfirm();

    if (!isConfirm) return;

    const { error } = await supabase
      .from("users")
      .update({ status: "Suspended", suspend_timestamp: new Date() })
      .eq("id", data.id);

    if (error) {
      return console.log(error);
    }

    await supabase.from("notification").insert({
      title: `Driver ${data.name} Suspended`,
      type: "Suspension",
      description: `The driver ${data.name} has been suspended for 3 days due to policy violations.`,
      reporter: "System",
      status: "Notification",
      isUnread: true,
    });

    toast("Driver suspended successfully in 3 days");
  };

  return (
    <div className="bg-white p-5 w-full rounded-md mt-10 border-dgray/20 border">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">Truck Drivers</h1>
          <p className="text-lgray text-xs">
            Showing {driver?.length} of {driver?.length} truck driver members
          </p>
        </div>

        <button
          onClick={() => exportToCSV(driver, "drivers")}
          className="bg-blue text-white py-1 text-xs px-4 rounded-sm"
        >
          Export
        </button>
      </div>
      <div className="p-5">
        <div className="max-h-[400px] overflow-y-scroll">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="text-dgray text-sm">
                <th className="text-start font-[400] pb-3">Driver</th>
                <th className="text-start font-[400] pb-3">Contact</th>
                <th className="text-start font-[400] pb-3">
                  License & Experience
                </th>
                <th className="text-start font-[400] pb-3">
                  Assigned Truck & Route
                </th>
                <th className="text-start font-[400] pb-3">Status</th>
                <th className="text-start font-[400] pb-3">Last Active</th>
                <th className="text-start font-[400] pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {driver.length > 0 &&
                driver
                  ?.filter(
                    (item: any) =>
                      !item?.isPending &&
                      (search === "" ||
                        item?.name
                          ?.toLowerCase()
                          .includes(search.toLowerCase()))
                  )
                  .map((driver: UserType, index: number) => (
                    <tr key={index} className="border-b border-dgray/20">
                      <td className="flex items-center justify-start gap-2 py-4">
                        <div className="bg-green/80 text-white w-8 h-8 flex items-center justify-center text-xs rounded-full">
                          {nameSlicer(driver?.name)}
                        </div>
                        <div className="leading-1">
                          <span className="text-dgray font-medium text-xs">
                            {driver?.name}
                          </span>
                          <br />
                          <span className="text-llgray font-medium text-xs">
                            {driver?.employee_id}
                          </span>
                        </div>
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        <div className="leading-1">
                          <span className="text-dgray font-medium text-xs">
                            {driver?.email}
                          </span>
                          <br />
                          <span className="text-llgray font-medium text-xs">
                            {driver?.phone}
                          </span>
                        </div>
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        <div className="leading-1">
                          <span className="text-dgray font-medium text-xs">
                            {driver?.license_no}
                          </span>
                          <br />
                          <span className="text-llgray font-medium text-xs">
                            {driver?.experience} years
                          </span>
                        </div>
                      </td>
                      <td className="py-4 leading-1">
                        <div className="leading-1">
                          <span className="text-dgray font-medium text-xs">
                            {driver?.assigned_truck || "Not Assigned"}
                          </span>
                          <br />
                          <div className="flex items-start gap-2">
                            {driver?.assigned_route?.map(
                              (item: any, index: number) => (
                                <span
                                  key={index}
                                  className="text-llgray font-medium max-w-[100px] truncate text-xs"
                                >
                                  {item.name},
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        <span
                          className={`${colorDeterminer("", driver.status)}`}
                        >
                          {driver?.status}
                        </span>
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        {driver?.last_active || "No data"}
                      </td>
                      <td className="text-dgray flex items-center gap-2 text-center text-xs">
                        <div className="flex items-center gap-2 justify-start">
                          <Icon
                            icon="carbon:view"
                            onClick={() =>
                              openAndCloseModal("view_truck_driver", driver)
                            }
                            className="text-lg cursor-pointer"
                          />
                        </div>

                        <div className="flex items-center gap-2 justify-start">
                          <Icon
                            icon="mdi:exclamation-thick"
                            onClick={() => handleSuspend(driver)}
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

export default TruckDrivers;
