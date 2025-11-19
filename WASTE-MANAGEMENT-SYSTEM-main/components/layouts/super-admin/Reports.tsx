import React, { useEffect, useState } from "react";
import Navbar from "@/components/molecule/Navbar";
import Report from "@/components/molecule/report/Report";

import Search from "@/components/atoms/Search";
import ReportCollection from "@/components/molecule/report/ReportCollection";

import Button from "@/components/atoms/Button";
import useModalOpener from "@/hooks/useModalOpener";
import EditReportModal from "@/components/atoms/modals/report-super-admin/EditReportModal";
import supabase from "@/hooks/supabase";
import ReportModal from "@/components/atoms/modals/emergency/ReportModal";
import { exportToCSV } from "@/helper/general";
import WasteCollected from "@/components/molecule/report/WasteCollected";
import EmergencyModal from "@/components/atoms/modals/emergency/EmergencyModal";

const Reports = () => {
  const { modalAtrributes } = useModalOpener();

  const [filters, setFilters] = useState({
    status: "All Reports",
    severity: "All Severity",
    search: "",
  });

  const selectionSelect = [
    {
      name: "status",
      values: ["All Reports", "Pending", "In Progress", "Resolved"],
    },
    {
      name: "severity",
      values: ["All Severity", "High", "Medium", "Low"],
    },
  ];

  const [reports, setReports] = useState<any>([]);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("reports")
        .select(
          "id,created_at,coord,status,incident_type,reporter,contact,barangay,severity_lvl,description"
        )
        .order("created_at", { ascending: false });

      if (error) {
        console.log(error);
      }
      setReports(data);
    };

    GET();
  }, [refresh]);

  return (
    <div className="w-full h-full select-none">
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "view_report_info" && <ReportModal />}
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "edit_report_info" && <EditReportModal />}
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "view_emergency_info" && (
          <EmergencyModal />
        )}
      <Navbar
        title="Reports Management"
        description="Monitor and manage all incident reports"
      >
        <>
          <Button
            title="Refresh"
            icon="material-symbols:refresh"
            createTrigger={() => setRefresh(!refresh)}
          />
          <Button
            title="Export"
            icon="ph:export"
            btnStyle="bg-black/80 text-white hover:bg-black/90"
            createTrigger={() => exportToCSV(reports, "report-list")}
          />
        </>
      </Navbar>

      <div className="p-7 w-full">
        <Report data={reports} />

        <div className="w-full">
          <Search data={selectionSelect} setFilter={setFilters} />
          <ReportCollection reports={reports} filters={filters} />
          <WasteCollected />
        </div>
      </div>
    </div>
  );
};

export default Reports;
