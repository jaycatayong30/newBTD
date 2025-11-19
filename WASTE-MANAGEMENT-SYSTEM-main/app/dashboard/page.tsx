"use client";
import React, { useEffect } from "react";
import Sidebar from "@/components/molecule/Sidebar";
import RouteManangement from "@/components/layouts/admin/RouteManangement";
import StaffManangement from "@/components/layouts/admin/StaffManagement";
import PendingAccounts from "@/components/layouts/admin/PendingAccounts";
import Notification from "@/components/layouts/admin/Notification";
import Settings from "@/components/layouts/admin/Settings";
import Map from "@/components/layouts/super-admin/Map";
import Reports from "@/components/layouts/super-admin/Reports";
import Analytics from "@/components/layouts/super-admin/Analytics";
import { currentTab, useAtom } from "@/helper/atoms";
import Emergency from "@/components/layouts/super-admin/Emergency";
import Dashboard from "@/components/layouts/super-admin/Dashboard";
import TruckManagement from "@/components/layouts/super-admin/TruckManagement";
import TruckCompanyManangement from "@/components/layouts/truck-driver/TruckCompanyManagement";
import DriverCompanyManagement from "@/components/layouts/truck-driver/DriverCompanyManagement";
import AssignDriverToRoute from "@/components/layouts/dispatcher/AssignDriverToRoute";
import AssignTruckDriver from "@/components/layouts/dispatcher/AssignTruckDriver";
import supabase from "@/hooks/supabase";
import { toast } from "@/helper/general";
import Employees from "@/components/layouts/super-admin/Employees";
import { CheckJwt } from "@/service/user-service/POST";
import { useRouter } from "next/navigation";
import PerformanceReports from "@/components/layouts/admin/Performance";
import TruckLocationMap from "@/components/molecule/map/TruckLocationMap";
import TruckLocation from "@/components/layouts/super-admin/MapTruckLocation";
import { error } from "console";
const Page = () => {
  const [tab] = useAtom<string>(currentTab);
  const router = useRouter();

  useEffect(() => {
    const channel = supabase
      .channel("realtime:notifications")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notification" },
        (payload) => {
          if (payload.new) {
            toast("New Notification");
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    const check = async () => {
      const res = await CheckJwt();

      console.log(res);
      if (res.status == "Expired") {
        localStorage.clear();
        router.push("/");
        toast("Token expired. Re login");
        return;
      }
    };

    check();
  }, []);

  useEffect(() => {
    const setActiveStatus = async () => {
      const email = JSON.parse(localStorage.getItem("role") || "{}").email;
      const { error } = await supabase
        .from("users")
        .update({ status: "Active" })
        .eq("email", email);

      if (error) {
        console.log(error);
      }
    };

    setActiveStatus();
  }, []);

  return (
    <div className="h-screen flex   w-screen bg-dgray/10">
      <div>
        <Sidebar />
      </div>
      <div className="w-[100%] h-full bg-llgray/5 overflow-y-auto">
        {tab == "/routes" && <RouteManangement />}
        {tab == "/staff" && <StaffManangement />}
        {tab == "/pending" && <PendingAccounts />}
        {tab == "/notification" && <Notification />}
        {tab == "/settings" && <Settings />}

        {tab == "/dashboard" && <Dashboard />}

        {tab == "/employees" && <Employees />}
        {tab == "/trucks" && <TruckManagement />}
        {tab == "/map" && <Map />}
        {tab == "/reports" && <Reports />}
        {tab == "/analytics" && <Analytics />}
        {tab == "/emergency" && <Emergency />}

        {tab == "/truck-company-performance-report" && <PerformanceReports />}
        {tab == "/truck-company-management" && <TruckCompanyManangement />}
        {tab == "/truck-company-driver-management" && (
          <DriverCompanyManagement />
        )}

        {tab == "/assign-route" && <AssignDriverToRoute />}
        {tab == "/manage-truck-driver" && <AssignTruckDriver />}

        {tab == "/truck-location" && <TruckLocation />}
      </div>
    </div>
  );
};

export default Page;
