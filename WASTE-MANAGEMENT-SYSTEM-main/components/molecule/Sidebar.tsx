"use client";
import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";
import { currentTab, useAtom } from "@/helper/atoms";
import { toast } from "@/helper/general";
import supabase from "@/hooks/supabase";

const Sidebar = () => {
  const [isMinimize, setMinimize] = useState<boolean>(false);
  const [tab, setTab] = useAtom<string>(currentTab);
  const router = useRouter();

  const roles: Record<string, string> = {
    admin: "/routes",
    "super-admin": "/dashboard",
    "truck-company": "/truck-company-management",
    dispatcher: "/assign-route",
  };

  const title: any = {
    admin: "Admin Dashboard",
    "super-admin": "Main Admin Dashboard",
    "truck-company": "Truck Company Dashboard",
    dispatcher: "Dispatcher Dashboard",
  };

  const [role, setRole] = useState<{
    role: string;
    name: string;
    email: string;
  }>({
    role: "",
    name: "",
    email: "",
  });

  useEffect(() => {
    const stored = localStorage.getItem("role");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setRole({
          role: parsed.role,
          name: parsed.name,
          email: parsed.email,
        });
        setTab(roles[parsed.role]);
      } catch {
        setRole({ role: "", name: "", email: "" });
      }
    }
  }, []);

  const system = [
    {
      name: "Notifications",
      icon: "mdi:bell-outline",
      link: "/notification",
    },

    {
      name: "Settings",
      icon: "material-symbols:settings-outline-rounded",
      link: "/settings",
    },
  ];
  const navigation = [
    {
      name: "Assignment",
      icon: "tabler:route-2",
      link: "/routes",
      accessibleFor: ["admin"],
    },
    {
      name: "Staff Management",
      icon: "ci:users",
      link: "/staff",
      accessibleFor: ["admin"],
    },
    {
      name: "Pending Accounts",
      icon: "mdi:account-pending-outline",
      link: "/pending",
      accessibleFor: ["admin"],
    },
    {
      name: "Dashboard",
      icon: "mdi:view-dashboard-outline",
      link: "/dashboard",
      accessibleFor: ["super-admin"],
    },
    {
      name: "Employees",
      icon: "mdi:user",
      link: "/employees",
      accessibleFor: ["super-admin"],
    },
    {
      name: "Truck Management",
      icon: "mdi:truck-delivery-outline",
      link: "/trucks",
      accessibleFor: ["admin"],
    },
    {
      name: "Incidents",
      icon: "basil:document-outline",
      link: "/reports",
      accessibleFor: ["super-admin"],
    },
    {
      name: "Reports",
      icon: "mdi:google-analytics",
      link: "/analytics",
      accessibleFor: ["super-admin"],
    },
    {
      name: "Map View",
      icon: "hugeicons:maps-circle-02",
      link: "/map",
      accessibleFor: ["super-admin"],
    },
    {
      name: "Truck Location",
      icon: "hugeicons:maps-circle-02",
      link: "/truck-location",
      accessibleFor: ["truck-company"],
    },
    {
      name: "Emergency",
      icon: "material-symbols:e911-emergency-outline-sharp",
      link: "/emergency",
      accessibleFor: ["super-admin"],
    },

    {
      name: "Assign Route",
      icon: "tabler:route-2",
      link: "/assign-route",
      accessibleFor: ["dispatcher"],
    },

    {
      name: "Manage Truck Driver",
      icon: "mdi:truck-delivery-outline",
      link: "/manage-truck-driver",
      accessibleFor: ["dispatcher"],
    },

    {
      name: "Truck Management",
      icon: "mdi:truck-delivery-outline",
      link: "/truck-company-management",
      accessibleFor: ["truck-company"],
    },
    {
      name: "Driver Management",
      icon: "material-symbols:group",
      link: "/truck-company-driver-management",
      accessibleFor: ["truck-company"],
    },

    {
      name: "Performance Report",
      icon: "mdi:alert",
      link: "/truck-company-performance-report",
      accessibleFor: ["truck-company"],
    },
  ];

  const handleLogout = async () => {
    const email = JSON.parse(localStorage.getItem("role") || "{}").email;
    const { error } = await supabase
      .from("users")
      .update({ status: "Offline" })
      .eq("email", email);

    if (error) {
      console.log(error);
    }

      const name = JSON.parse(localStorage.getItem("role") || "{}").name;

    toast(`See you again! ${name}`);
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    router.push("/");
  };

  return (
    <div
      className={`h-full select-none ${
        isMinimize ? "w-[60px]  gap-2" : "w-[250px] gap-10"
      }  max-xl:gap-2 max-xl:w-fit  flex flex-col bg-white transition-all duration-500 ease-in-out  overflow-hidden border-r-1 border-llgray/40 p-3`}
    >
      <div
        className={`flex items-center justify-between ${
          isMinimize ? "p-0.5" : ""
        }`}
      >
        <div
          className={`flex gap-2 items-center  max-xl:hidden ${
            isMinimize ? "hidden" : "block"
          }`}
        >
          <Icon
            icon="material-symbols:shield-outline"
            className="text-3xl rounded-md p-1.5 bg-blue text-white"
          />
          <div>
            <h1 className="text-sm leading-4 font-semibold">
              {title[role.role]}
            </h1>
            <p className="text-lgray text-xs">Mandaluyong City</p>
          </div>
        </div>

        <Icon
          onClick={() => setMinimize(!isMinimize)}
          icon="material-symbols-light:side-navigation"
          className=" text-3xl  max-xl:hidden rounded-md  p-1.5 border-1
              cursor-pointer border-dgray text-dgray "
        />
      </div>

      <div className={`   ${isMinimize ? "h-fit" : ""} `}>
        <p
          className={`text-xs text-dgray font-medium  max-xl:hidden ${
            isMinimize ? "hidden" : "block"
          }`}
        >
          Navigation
        </p>

        <div className="h-fit mt-2">
          {navigation
            .filter((tab) => tab.accessibleFor.includes(role.role))
            .map((nav, index) => (
              <div
                onClick={() => setTab(nav.link)}
                key={index}
                className={`flex items-center gap-1 px-1 cursor-pointer 
                transition-all py-2 rounded-sm ${
                  tab == nav.link && "bg-llgray/20"
                } hover:bg-llgray/20 ${isMinimize && "p-2 px-2"}`}
              >
                <Icon icon={nav.icon} className="text-xl text-dgray" />
                <p
                  className={`text-dgray ${
                    isMinimize ? "hidden" : "block"
                  }  max-xl:hidden text-xs font-medium`}
                >
                  {nav.name}
                </p>
              </div>
            ))}
        </div>
      </div>

      <div className="h-full">
        <p
          className={`text-xs text-dgray font-medium  max-xl:hidden ${
            isMinimize ? "hidden" : "block"
          }`}
        >
          System
        </p>

        <div className="h-fit ">
          {system.map((nav, index) => (
            <div
              key={index}
              onClick={() => setTab(nav.link)}
              className={`flex items-center gap-1 px-1 cursor-pointer 
                transition-all py-2 rounded-sm ${
                  tab == nav.link && "bg-llgray/20"
                } hover:bg-llgray/20 ${isMinimize && "p-2 px-2"}`}
            >
              <Icon icon={nav.icon} className="text-xl text-dgray" />
              <p
                className={`text-dgray ${
                  isMinimize ? "hidden" : "block"
                }  max-xl:hidden text-xs font-medium`}
              >
                {nav.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between ">
        <div
          className={`flex items-center gap-2 ${
            isMinimize ? "hidden" : "block"
          }  max-xl:hidden`}
        >
          <div className={`${isMinimize ? "hidden" : "block"}  max-xl:hidden`}>
            <h1 className="text-xs leading-4 text-dgray font-medium truncate max-w-[300px]">
              {role.name}
            </h1>
            <p className="text-lgray text-xs capitalize">
              {role?.role?.replace("-", " ")}
            </p>
          </div>
        </div>
        <Icon
          onClick={() => handleLogout()}
          icon="material-symbols:logout"
          className={`text-lg ${
            isMinimize && " text-center w-full"
          } cursor-pointer  text-red`}
        />
      </div>
    </div>
  );
};

export default Sidebar;
