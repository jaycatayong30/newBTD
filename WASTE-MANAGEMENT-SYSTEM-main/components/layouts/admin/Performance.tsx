"use client";
import React, { useEffect, useState } from "react";
import Navbar from "@/components/molecule/Navbar";
import Button from "@/components/atoms/Button";
import supabase from "@/hooks/supabase";
import { Icon } from "@iconify/react";
import { dateFormatter, handleConfirm, toast } from "@/helper/general";

const PerformanceReports = () => {
  const role = JSON.parse(localStorage.getItem("role") || "{}").name;
  const [data, setData] = useState<any>([]);
  const [data2, setData2] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const GET = async () => {
      const { data: driverPerformance, error } = await supabase
        .from("waste")
        .select(
          "id,finished_time,start_time,time,route,driver,truck,created_at "
        )
        .eq("truck_company", role)
        .eq("isDeleted", false)
        .order("created_at", { ascending: false });
      if (error) {
        console.log(error);
      }
      setData(driverPerformance);

      const { data: driverViolations, error: error2 } = await supabase
        .from("performance")
        .select("*")
        .eq("truck_company", role)
        .eq("isDeleted", false)
         .order("created_at", { ascending: false });

      if (error2) {
        console.log(error2);
      }

      setData2(driverViolations);
    };

    GET();
  }, [loading]);

  const handleDelete = async (id: string, query: string) => {

    
         const isConfirmed = handleConfirm();
        
           
        
            if (!isConfirmed) {
              return console.log("request canceled")
            }
        

    const { error } = await supabase
      .from(query)
      .update({
        isDeleted: true,
      })
      .eq("id", id);
    if (error) {
      console.log(error);
    }

    toast("Record Deleted");
  };

  return (
    <div className="h-full w-full select-none">
      <Navbar
        title="Performance Reports"
        description="See the performance of your drivers"
      >
        <Button
          title="Refresh"
          icon="material-symbols:refresh"
          createTrigger={() => setLoading(!loading)}
        />
      </Navbar>

      <div className="p-3 h-full">
        <div className="flex flex-col justify-center items-center w-full gap-3">
          {/* Driver Performance */}
          <div className="bg-white p-5 w-full h-full rounded-md border-dgray/20 border">
            <h1 className="font-semibold text-xl">Driver Performance</h1>
            <p className="text-lgray text-xs">
              View driver performance when collecting waste
            </p>

            <div className="p-5">
              <div className="h-[300px] overflow-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-white">
                    <tr className="text-dgray text-sm">
                      <th className="text-start font-[400] pb-3">Driver</th>
                      <th className="text-start font-[400] pb-3">Truck</th>
                      <th className="text-start font-[400] pb-3">Date</th>
                      <th className="text-start font-[400] pb-3">Route</th>
                      <th className="text-start font-[400] pb-3">
                        Driver Schedule
                      </th>
                      <th className="text-start font-[400] pb-3">
                        Driver Start
                      </th>
                      <th className="text-start font-[400] pb-3">
                        Driver Finished
                      </th>
                      <th className="text-start font-[400] pb-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.length > 0 &&
                      data.map((row: any, index: number) => (
                        <tr key={index} className="border-b border-dgray/20">
                          <td className="text-dgray text-start text-xs py-4">
                            <div className="flex items-center gap-1">
                              <Icon icon="mdi:account" className="text-lg" />
                              {row?.driver || "N/A"}
                            </div>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <div className="flex items-center gap-1">
                              <Icon icon="mdi:truck" className="text-lg" />
                              {row?.truck || "N/A"}
                            </div>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <div className="flex items-center gap-1">
                              <Icon icon="mdi:calendar" className="text-lg" />
                              {dateFormatter(row?.created_at) || "N/A"}
                            </div>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <div className="flex items-center gap-1">
                              <Icon icon="mdi:truck" className="text-lg" />
                              {row?.route || 0}
                            </div>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <span className="text-llgray font-medium text-xs">
                              {row?.time.start || "N/A"} -{" "}
                              {row?.time.end || "N/A"}
                            </span>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <span>{row?.start_time || "Active"}</span>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <span>{row?.finished_time || "Active"}</span>
                          </td>

                          <td className="text-dgray text-center text-xs">
                            <div className="flex items-center gap-2 justify-start">
                              <Icon
                                onClick={() => handleDelete(row?.id, "waste")}
                                icon="mdi:trash-can-outline"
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

          {/* Driver Violations */}
          <div className="bg-white p-5 w-full rounded-md h-full border-dgray/20 border">
            <h1 className="font-semibold text-xl">Driver Violations</h1>
            <p className="text-lgray text-xs">
              View driver notes and violations
            </p>

            <div className="p-5">
              <div className="h-[300px] overflow-auto">
                <table className="w-full">
                  <thead className="sticky top-0 bg-white">
                    <tr className="text-dgray text-sm">
                      <th className="text-start font-[400] pb-3">Driver</th>
                      <th className="text-start font-[400] pb-3">Truck</th>
                      <th className="text-start font-[400] pb-3">Violation</th>
                      <th className="text-start font-[400] pb-3">Date</th>
                      <th className="text-start font-[400] pb-3">Plate No</th>

                      <th className="text-start font-[400] pb-3">Note</th>
                      <th className="text-start font-[400] pb-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data2.length > 0 &&
                      data2.map((row: any, index: number) => (
                        <tr key={index} className="border-b border-dgray/20">
                          <td className="text-dgray text-start text-xs py-4">
                            <div className="flex items-center gap-1">
                              <Icon icon="mdi:account" className="text-lg" />
                              {row?.driver || "N/A"}
                            </div>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <span>{row?.truck || "N/A"}</span>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <span>{row?.violation || "N/A"}</span>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <span>
                              {dateFormatter(row?.created_at) || "N/A"}
                            </span>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <span>{row?.plate_no || "N/A"}</span>
                          </td>

                          <td className="text-dgray text-start text-xs py-4">
                            <span>{row?.note || "N/A"}</span>
                          </td>

                          <td className="text-dgray text-center text-xs">
                            <div className="flex items-center gap-2 justify-start">
                              <Icon
                                onClick={() => handleDelete(row?.id, "performance")}
                                icon="mdi:trash-can-outline"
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
        </div>
      </div>
    </div>
  );
};

export default PerformanceReports;
