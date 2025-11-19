"use client";

import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import { GetAllStaffService } from "@/service/user-service/GET";
import { UserType } from "@/constant/general";
import { DeleteAccountService } from "@/service/barangay-staff/DELETE";
import { exportToCSV, handleConfirm } from "@/helper/general";
import supabase from "@/hooks/supabase";

const BarangayStaff = ({
  refresh,
  search,
}: {
  refresh: boolean;
  search: string;
}) => {
  const { openAndCloseModal } = useModalOpener();
  const [staff, setStaff] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const GET = async () => {
     
       const { data } = await supabase
                .from("users")
                .select("*")
                .eq("isPending", false)
                .eq("position", "barangay-staff");
      setStaff(data);
    };

    GET();

    return () => {
      console.log("Cleaning up staff");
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

    slicedName.map(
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">Barangay Staff</h1>
          <p className="text-lgray text-xs">
            Showing {staff?.length} of {staff?.length} staff members
          </p>
        </div>

        <button
         onClick={()=>exportToCSV( staff,"barangay-staff")}
         className="bg-blue text-white py-1 text-xs px-4 rounded-sm">
          Export
        </button>
      </div>

      <div className="p-5">
        <div className="max-h-[400px] overflow-y-scroll">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="text-dgray text-sm">
                <th className="text-start font-[400] pb-3">Staff Member</th>
                <th className="text-start font-[400] pb-3">Contact</th>
                <th className="text-start font-[400] pb-3">Role</th>
                <th className="text-start font-[400] pb-3">Reports</th>
                <th className="text-start font-[400] pb-3">Status</th>
                <th className="text-start font-[400] pb-3">Last Active</th>
                <th className="text-start font-[400] pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {staff?.length > 0 &&
                staff
                  ?.filter(
                    (staff : any) =>
                      staff.position == "barangay-staff" &&
                      (search == "" ||
                        staff?.name
                          ?.toLowerCase()
                          .includes(search.toLowerCase()))
                  )
                  .map((staff: UserType, index: number) => (
                    <tr key={index} className="border-b border-dgray/20">
                      <td className="flex items-center justify-start gap-2 py-4">
                        <div className="bg-blue/80 text-white w-8 h-8 flex items-center justify-center text-xs rounded-full">
                          {nameSlicer(staff?.name)}
                        </div>
                        <div className="leading-1">
                          <span className="text-dgray font-medium text-xs">
                            {staff?.name}
                          </span>
                          <br />
                          <span className="text-llgray font-medium text-xs">
                            {staff?.employee_id}
                          </span>
                        </div>
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        <div className="leading-1">
                          <span className="text-dgray font-medium text-xs">
                            {staff?.email}
                          </span>
                          <br />
                          <span className="text-llgray font-medium text-xs">
                            {staff?.phone}
                          </span>
                        </div>
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        <div className="flex capitalize items-center gap-1">
                          <Icon icon="mdi:account" className="text-lg" />
                          {staff?.position.replace("-", " ")}
                        </div>
                      </td>
                      <td className="py-4 leading-1 w-fit text-center flex flex-col  items-center">
                        <span className="text-dgray font-semibold w-full text-sm">
                          4
                        </span>
                        <br />
                        <span className="text-llgray font-medium text-xs">
                          this month
                        </span>
                      </td>
                      <td className={`text-dgray text-start text-xs py-4 `}>
                        <span
                          className={`${colorDeterminer("", staff.status)}`}
                        >
                          {staff?.status}
                        </span>
                      </td>
                      <td className="text-dgray text-start text-xs py-4">
                        {staff?.last_active}
                      </td>
                      <td className="text-dgray text-center text-xs">
                        <div className="flex items-center gap-2 justify-start">
                          <Icon
                            icon="carbon:view"
                            onClick={() =>
                              openAndCloseModal("view_staff", staff)
                            }
                            className="text-lg cursor-pointer"
                          />
                          <Icon
                            icon="material-symbols:edit"
                            onClick={() =>
                              openAndCloseModal("edit_staff", staff)
                            }
                            className="text-lg cursor-pointer"
                          />
                          <button
                            onClick={() => deleteAccount(staff?.id)}
                            disabled={isLoading}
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

export default BarangayStaff;
