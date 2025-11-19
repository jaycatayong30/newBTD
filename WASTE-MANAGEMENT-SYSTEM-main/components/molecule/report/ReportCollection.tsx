import React from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import supabase from "@/hooks/supabase";
import { handleConfirm, toast } from "@/helper/general";

const ReportCollection = ({ reports, filters }: any) => {
  const { openAndCloseModal } = useModalOpener();

  const colorDeterminer = (percentage: string, status: string) => {
    const percentageValue = parseInt(percentage.replace("%", ""));
    if (
      percentageValue >= 89 ||
      ["High,Medium"].includes(status) ||
      status == "High"
    ) {
      return "text-red bg-red/20 border border-red w-fit h-fit px-2  rounded-full";
    } else if (
      (percentageValue >= 79 && percentageValue <= 88) ||
      status == "Resolved" ||
      status == "In Progress" ||
      status == "Completed"
    ) {
      return "text-green bg-green/20 border border-green w-fit h-fit px-2  rounded-full";
    } else if (status == "Pending" || status == "Medium") {
      return "text-orange bg-orange/20 border border-orange w-fit h-fit px-2  rounded-full";
    }
  };

  const dateFormatter = (dateString: string) => {
    const options: any = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };


  const handleDeleteRoute = async (id: any) => {

    const isConfirmed = handleConfirm();

    if (!isConfirmed) {
      return console.log("request canceled");
    }

    await supabase.from("reports").delete().eq("id", id)
    await supabase.from("routes").delete().eq("emergency_id", id)

    toast("Incident Report Deleted Successfully")
    
  }

  return (
    <div className="bg-white p-5 w-full rounded-md mt-5 border-dgray/20 border">
      <h1 className="font-semibold text-xl">All Reports</h1>
      <p className="text-lgray text-xs">
        Showing {reports.length} of {reports.length} reports
      </p>

      <div className="p-5">
        <div className="max-h-[370px] overflow-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-white">
              <tr className="text-dgray text-sm">
                <th className="text-start font-[400] pb-3">Report ID</th>
                <th className="text-start font-[400] pb-3">Barangay</th>
                <th className="text-start font-[400] pb-3">Location</th>
                <th className="text-start font-[400] pb-3">Reporter</th>
                <th className="text-start font-[400] pb-3">Severity</th>
                <th className="text-start font-[400] pb-3">Status</th>
                <th className="text-start font-[400] pb-3">Date</th>
                <th className="text-start font-[400] pb-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {reports
                .filter(
                  (report: any) =>
                  
                    (filters.search == "" ||
                      report?.barangay
                        .toLowerCase()
                        .includes(filters.search.toLowerCase())) &&
                    (filters.status == "All Reports" ||
                      report?.status
                        .toLowerCase()
                        .includes(filters.status.toLowerCase())) &&
                    (filters.severity == "All Severity" ||
                      report?.severity_lvl
                        .toLowerCase()
                        .includes(filters.severity.toLowerCase()))
                )
                .map((route: any, index: any) => (
                  <tr key={index} className="border-b border-dgray/20">
                    <td className="py-4 leading-1">
                      <span className="text-dgray font-medium text-xs font-mono">
                        R-{index + 1}
                      </span>
                    </td>
                    <td className="py-4 leading-1">
                      <span className="text-dgray font-medium text-xs ">
                        {route.barangay}
                      </span>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      <div className="leading-1">
                        <span className="text-dgray font-medium text-xs">
                          {route.incident_type}
                        </span>
                        <br />
                        <span className="text-llgray font-medium text-xs">
                          {route.coord.latitude} • {route.coord.longitude}{" "}
                        </span>
                      </div>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      <div className="leading-1">
                        <span className="text-dgray font-medium text-xs">
                          {route.reporter}
                        </span>
                        <br />
                        <span className="text-llgray font-medium text-xs">
                          {route.position}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 leading-1">
                      <span className="text-dgray font-medium text-xs">
                        <span>{route.severity_lvl}</span>
                      </span>
                    </td>
                    <td className={`text-dgray text-start text-xs py-4`}>
                      <span className={`${colorDeterminer("", route.status)}`}>
                        {route.status}
                      </span>
                    </td>
                    <td className="text-dgray text-start text-xs py-4">
                      <div className="leading-1">
                        <span className="text-dgray font-medium text-xs">
                          {dateFormatter(route.created_at)}
                        </span>
                      </div>
                    </td>
                    <td className="text-dgray text-center text-xs">
                      <div className="flex items-center gap-2 justify-start">
                        <Icon
                          onClick={() =>
                            openAndCloseModal(`view_report_info`, route.id)
                          }
                          icon="carbon:view"
                          className="text-lg cursor-pointer"
                        />
                        <Icon
                          onClick={() =>
                            openAndCloseModal(`edit_report_info`, route)
                          }
                          icon="pajamas:assignee"
                          className="text-lg text-dgray/70 cursor-pointer"
                        />

                         <Icon
                          onClick={() =>
                            handleDeleteRoute(route.id)
                          }
                          icon="mdi:trash-can-outline"
                          className="text-lg cursor-pointer text-red/60"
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

export default ReportCollection;
