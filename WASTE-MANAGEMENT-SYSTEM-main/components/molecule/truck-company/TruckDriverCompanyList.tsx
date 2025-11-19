import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import { UserType } from "@/constant/general";
import { GetAllDriverService, GetAllStaffService } from "@/service/user-service/GET";
import { DeleteAccountService } from "@/service/barangay-staff/DELETE";
import { handleConfirm } from "@/helper/general";
import supabase from "@/hooks/supabase";

const TruckDriverCompanyList = ({ refresh, search }: { refresh: boolean, search: string }) => {
  const { openAndCloseModal } = useModalOpener();
  const [driver, setDriver] = useState<any>([]);

    useEffect(() => {
       const GET = async () => {
         const stored = localStorage.getItem("role");
         const role = stored ? JSON.parse(stored) : null;
       
         if (role.name) {
           const { data } = await supabase
             .from("users")
             .select("*")
             .eq("position", "driver")
             .eq("truck_company", role.name);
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
      return "text-green bg-green/20 border border-green w-fit h-fit px-2  rounded-full";
    } else if (
      (percentageValue >= 79 && percentageValue <= 88) ||
      status == "Offline" ||
      status == "Maintenance"
    ) {
      return "text-orange bg-orange/20 border border-orange w-fit h-fit px-2  rounded-full";
    } else {
      return "text-red bg-red/20 border border-red w-fit h-fit px-2  rounded-full";
    }
  };

  const nameSlicer = (name: string) => {
    let returnedName = "";
    const slicedName = name.split(" ");

    slicedName.map((item) => (returnedName += item.slice(0, 1)));

    return returnedName;
  };

  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async (id: string) => {

    
         const isConfirmed = handleConfirm();
        
           
        
            if (!isConfirmed) {
              return console.log("request canceled")
            }
        

    setIsLoading(true);
    const res = await DeleteAccountService(id);
    alert(res.status);
    setIsLoading(false);
    openAndCloseModal("");
  };

  return (
    <div className="bg-white p-5 w-full rounded-md  mt-2 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Truck Drivers</h1>
      <p className="text-lgray text-xs">
        Showing {driver?.length} of {driver?.length} truck driver members
      </p>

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
                driver?.filter((item: any) => item?.name?.toLowerCase().includes(search.toLowerCase())).map((route: any, index: number) => (
                  <tr key={index} className="border-b border-dgray/20">
                    <td className="flex items-center justify-start gap-2 py-4">
                      <div className="bg-green/80 text-white w-8 h-8 flex items-center justify-center text-xs rounded-full">
                        {nameSlicer(route?.name)}
                      </div>
                      <div className="leading-1">
                        <span className="text-dgray font-medium text-xs">
                          {route?.name}
                        </span>
                        <br />
                        <span className="text-llgray font-medium text-xs">
                          {route?.employee_id}
                        </span>
                      </div>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      <div className="leading-1">
                        <span className="text-dgray font-medium text-xs">
                          {route?.email}
                        </span>
                        <br />
                        <span className="text-llgray font-medium text-xs">
                          {route?.phone}
                        </span>
                      </div>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      <div className="leading-1">
                        <span className="text-dgray font-medium text-xs">
                          {route?.license_no}
                        </span>
                        <br />
                        <span className="text-llgray font-medium text-xs">
                          {route?.experience} years
                        </span>
                      </div>
                    </td>
                    <td className="py-4 leading-1">
                      <div className="leading-1">
                        <div className="flex items-start gap-2">
                      <span className="text-llgray font-medium text-xs">
                        {route?.assigned_truck || "No data"}
                        </span>
                        </div>
                        <br />
                        <div className="flex items-start gap-2 truncate ">
                          {route?.assigned_route?.map(
                            (item: any, index: number) => (
                              <span
                                key={index}
                                className="text-llgray truncate max-w-[100px] font-medium text-xs"
                              >
                                {item.name || "No data"},
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </td>
                    <td className={`text-dgray text-start text-xs py-4 `}>
                      <span className={`${colorDeterminer("", route.status)}`}>
                        {route?.status}
                      </span>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      {route?.last_active || "No data"}
                    </td>
                    <td className="text-dgray text-center text-xs">
                      <div className="flex items-center gap-2 justify-start">
                        <Icon
                          icon="carbon:view"
                          onClick={() => openAndCloseModal("view_driver_admin", route)}
                          className="text-lg cursor-pointer"
                        />
                        <Icon
                          icon="material-symbols:edit"
                          onClick={() => openAndCloseModal("edit_driver_admin", route)}
                          className="text-lg cursor-pointer"
                        />
                        <button disabled={isLoading} onClick={() => handleDelete(route.id)}>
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

export default TruckDriverCompanyList;
