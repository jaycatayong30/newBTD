"use client";

import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import { GetAllStaffService } from "@/service/user-service/GET";
import { UserType } from "@/constant/general";
import { DeleteAccountService } from "@/service/barangay-staff/DELETE";
import { exportToCSV, handleConfirm } from "@/helper/general";

const DispatcherList = ({ refresh, search }: { refresh: boolean, search : string }) => {
  const { openAndCloseModal } = useModalOpener();
  const [dispatcher, setDispatcher] = useState<UserType[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const GET = async () => {
      const dispatchers = await GetAllStaffService("dispatcher");
      setDispatcher(dispatchers);
    };

    GET();
    return () => {
      console.log("Cleaning up dispatchers");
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
    const slicedName = name?.split(" ") 

    slicedName?.map(
      (item) => (returnedName += item.slice(0, 1).toLocaleUpperCase())
    );

    return returnedName;
  };

  const deleteAccount = async (id: string | undefined) => {
    
         const isConfirmed = handleConfirm();
        
           
        
            if (!isConfirmed) {
              return console.log("request canceled")
            }
        
    setIsLoading(true);
    const res = await DeleteAccountService(id);
    setIsLoading(false);
    alert(res.status);
  };

  return (
    <div className="bg-white p-5 w-full rounded-md mt-10 border-dgray/20 border">
      <div  className="flex items-center justify-between">
       <div>
           <h1 className="font-semibold text-xl">Dispatchers</h1>
      <p className="text-lgray text-xs">
        Showing {dispatcher?.length} of {dispatcher?.length} dispatchers
      </p>
       </div>

        <button
               onClick={()=>exportToCSV( dispatcher,"dispatchers")}
               className="bg-blue text-white py-1 text-xs px-4 rounded-sm">
                Export
              </button>
      </div>

      <div className="p-5">
        <div className="max-h-[400px] overflow-y-scroll">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="text-dgray text-sm">
                <th className="text-start font-[400] pb-3">Dispatcher Name</th>
                <th className="text-start font-[400] pb-3">Contact</th>
                <th className="text-start font-[400] pb-3">Role</th>
                <th className="text-start font-[400] pb-3">Truck Company </th>
                <th className="text-start font-[400] pb-3">Status</th>
                <th className="text-start font-[400] pb-3">Last Active</th>
                <th className="text-start font-[400] pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {dispatcher?.length > 0 &&
                dispatcher?.filter((item: UserType) => item?.name?.toLowerCase().includes(search.toLowerCase())).map((route: UserType, index: number) => (
                  <tr key={index} className="border-b border-dgray/20">
                    <td className="flex items-center justify-start gap-2 py-4">
                      <div className="bg-orange/80 text-white w-8 h-8 flex items-center justify-center text-xs rounded-full">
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
                      <div className="flex capitalize items-center gap-1">
                        <Icon icon="mdi:account" className="text-lg" />
                        {route?.position.replace("-", " ")}
                      </div>
                    </td>
                    <td className="py-4 leading-1 w-fit text-center flex flex-col  items-center">
                      <span className="text-llgray font-medium text-xs">
                        {route?.truck_company}
                      </span>
                    </td>
                    <td className={`text-dgray text-start text-xs py-4 `}>
                      <span className={`${colorDeterminer("", route.status)}`}>
                        {route?.status}
                      </span>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      {route?.last_active}
                    </td>
                    <td className="text-dgray text-center text-xs">
                      <div className="flex items-center gap-2 justify-start">
                        <Icon
                          icon="carbon:view"
                          onClick={() =>
                            openAndCloseModal("view_dispatcher", route)
                          }
                          className="text-lg cursor-pointer"
                        />
                        <Icon
                          icon="material-symbols:edit"
                          onClick={() =>
                            openAndCloseModal("edit_dispatcher", route)
                          }
                          className="text-lg cursor-pointer"
                        />
                        <button
                          disabled={isLoading}
                          onClick={() => deleteAccount(route?.id)}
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

export default DispatcherList;
