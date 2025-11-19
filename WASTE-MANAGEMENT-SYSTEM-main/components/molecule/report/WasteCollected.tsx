import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import supabase from "@/hooks/supabase";
import { exportToCSV } from "@/helper/general";

const WasteCollected = () => {
  const { openAndCloseModal } = useModalOpener();
  const [reports, setReports] = useState<any>([]);

  const dateFormatter = (dateString: string) => {
    const options: any = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("waste")
        .select(
          "id, created_at, waste_vol, truck, feedback, driver, time, description, finished_time, schedule, route, coord, status, start_time, inspector"
        )
        .eq("status", "Completed")
        .order("created_at", { ascending: false });

      if (error) return console.log(error);
      setReports(data);
    };

    GET();
  }, []);

  return (
    <div className="bg-white p-5 w-full rounded-md mt-5 border border-dgray/20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">Waste Collected Report</h1>
          <p className="text-lgray text-xs">
            Showing {reports.length} of {reports.length} reports
          </p>
        </div>

        <button
          onClick={() => exportToCSV(reports, "waste-collected")}
          className="bg-blue text-white py-1 text-xs px-4 rounded-sm"
        >
          Export
        </button>
      </div>

      <div className="p-5">
        <div className="max-h-[370px] overflow-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="sticky top-0 bg-white border-b border-dgray/20">
              <tr className="text-dgray text-xs">
                <th className="text-left py-3 px-2 w-[12%]">Route</th>
                <th className="text-left py-3 px-2 w-[10%]">Schedule</th>
                <th className="text-left py-3 px-2 w-[16%]">
                  Inspector & Feedback
                </th>
                <th className="text-left py-3 px-2 w-[14%]">Driver & Truck</th>
                <th className="text-left py-3 px-2 w-[10%]">Waste</th>
                <th className="text-left py-3 px-2 w-[12%]">Date</th>
                <th className="text-left py-3 px-2 w-[13%]">Scheduled Time</th>
                <th className="text-left py-3 px-2 w-[13%]">Start – End</th>
                <th className="text-center py-3 px-2 w-[6%]">Action</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((route: any, index: number) => (
                <tr
                  key={index}
                  className="border-b border-dgray/10 hover:bg-gray-50 transition-colors"
                >
                  {/* Route */}
                  <td className="py-3 px-2 text-xs text-dgray font-medium font-mono">
                    {route.route}
                  </td>

                  {/* Schedule */}
                  <td className="py-3 px-2 text-xs text-dgray whitespace-nowrap">
                    {route.schedule
                      ?.map((item: string) => item.slice(0, 1).toUpperCase())
                      .join(", ")}
                  </td>

                  {/* Inspector & Feedback */}
                  <td className="py-3 px-2 text-xs leading-tight">
                    <span className="block text-dgray font-medium">
                      {route.inspector || "N/A"}
                    </span>
                    <span className="block text-llgray">
                      {route.description
                        ? `${route.description} — ⭐ ${route.feedback}`
                        : "No feedback"}
                    </span>
                  </td>

                  {/* Driver & Truck */}
                  <td className="py-3 px-2 text-xs leading-tight">
                    <span className="block text-dgray font-medium">
                      {route.driver || "N/A"}
                    </span>
                    <span className="block text-llgray">
                      {route.truck || "—"}
                    </span>
                  </td>

                  {/* Waste */}
                  <td className="py-3 px-2 text-xs text-dgray font-medium whitespace-nowrap">
                    {route.waste_vol} KG
                  </td>

                  {/* Date */}
                  <td className="py-3 px-2 text-xs text-dgray whitespace-nowrap">
                    {dateFormatter(route.created_at)}
                  </td>

                  {/* Scheduled Time */}
                  <td className="py-3 px-2 text-xs text-dgray whitespace-nowrap">
                    {route.time?.start || "—"} - {route.time?.end || "—"}
                  </td>

                  {/* Actual Time */}
                  <td className="py-3 px-2 text-xs text-dgray whitespace-nowrap">
                    {route.start_time || "—"} - {route.finished_time || "—"}
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-2 text-center">
                    <Icon
                      onClick={() =>
                        openAndCloseModal(
                          `view_emergency_info`,
                          `${route.id}&waste`
                        )
                      }
                      icon="carbon:view"
                      className="text-lg cursor-pointer hover:text-blue-600 transition"
                    />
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

export default WasteCollected;
