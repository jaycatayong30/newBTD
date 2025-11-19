"use client";
import React, { useEffect, useState } from "react";
import Navbar from "../../molecule/Navbar";
import NotificationWrapper from "@/components/molecule/notification/NotificationWrapper";
import BreadCrumbs from "@/components/atoms/BreadCrumbs";
import Search from "@/components/atoms/Search";
import AllNotification from "@/components/molecule/notification/AllNotification";
import NotificationCard from "@/components/molecule/notification/NotificationCard";
import Button from "@/components/atoms/Button";
import supabase from "@/hooks/supabase";
 
const Notification = () => {
  
  const [refresh, setRefresh] = useState(false);

  const [notifications, setNotification] = useState<any>([]);
  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
      .from("notification").select("*")
       .order("created_at", { ascending: false });
      if (error) {
        console.log(error);
      } else {
        setNotification(data);
      }
    };

    GET();

      
  }, [refresh]);

  const [choice, setChoice] = useState("All Notification");
  const selection = [
    "All Notification",
    "Unread",
    "Critical",
    "Incident Reports",
  ];

  const [filters, setFilters] = useState({
    search: "",
    status: "",
    prio: "",
  });

  console.log(filters);

  const selectionSelect = [
    { name: "status", values: ["All Status", "Unread", "Incident Reports"] },
    {
      name: "prio",
      values: [
        "All Priorities",
        "Critical",
        "High",
        "Medium",
        "Warning",
        "Low",
        "Info",
      ],
    },
  ];
 
  return (
    <div className="h-full w-full select-none">
      <Navbar
        title="Notification"
        description="Incident reports and system alerts from field staff and drivers"
      >
        <>
          <Button
            title="Refresh"
            icon="material-symbols:refresh"
            createTrigger={() => setRefresh(!refresh)}
          />
         
        </>
      </Navbar>

      <div className="p-7">
        <NotificationWrapper data={notifications} />

        <div className="mt-5">
          <BreadCrumbs
            choice={choice}
            setChoice={setChoice}
            selection={selection}
          />
        </div>

        {choice == "All Notification" && (
          <>
            <Search data={selectionSelect} setFilter={setFilters} />
            <div>
              <AllNotification
                title="All Notification"
                description="All notifications"
              >
                <div className="w-full h-[400px] max-2xl:h-[250px] overflow-auto">
                  {notifications
                    ?.filter((item: any) => {
                      // search filter
                      const matchesSearch =
                        !filters.search ||
                        item.title
                          .toLowerCase()
                          .includes(filters.search.toLowerCase());

                      // status filter
                      const matchesStatus =
                        !filters.status ||
                        filters.status === "All Status" ||
                        (filters.status === "Unread" && item.isUnread) ||
                        (filters.status === "Read" && !item.isUnread);

                      // priority filter
                      const matchesPrio =
                        !filters.prio ||
                        filters.prio === "All Priorities" ||
                        item.status.toLowerCase() ===
                          filters.prio.toLowerCase();

                      return matchesSearch && matchesStatus && matchesPrio;
                    })
                    .map((notification: any) => (
                      <NotificationCard
                        key={notification.id}
                        data={notification}
                      />
                    ))}
                 
                </div>
              </AllNotification>
            </div>
          </>
        )}

        {choice == "Unread" && (
          <div className=" w-full overflow-auto">
            <AllNotification
              title="Unread Notifications"
              description="Notifications that require your attention"
            >
                 <div className="w-full h-[400px] max-2xl:h-[250px] overflow-auto">
                {notifications
                  ?.filter((item: any) => item.isUnread)
                  .map((notification: any) => (
                    <NotificationCard
                      key={notification.id}
                      data={notification}
                    />
                  ))}
              </div>
            </AllNotification>
          </div>
        )}

        {choice == "Critical" && (
          <div className=" w-full  overflow-auto">
            <AllNotification
              title="Critical Notifications"
              description="High priority alerts that need immediate attention"
            >
                 <div className="w-full h-[400px] max-2xl:h-[250px] overflow-auto">
                {notifications
                  ?.filter((item: any) =>
                    ["Critical", "High", "Medium", "Urgent"].includes(
                      item.status.split("-")[0].trim()
                    )
                  )
                  .map((notification: any) => (
                    <NotificationCard
                      key={notification.id}
                      data={notification}
                    />
                  ))}
              </div>
            </AllNotification>
          </div>
        )}

        {choice == "Incident Reports" && (
          <div className=" w-full  overflow-auto">
            <AllNotification
              title="Incident Reports Notification"
              description="Reports submitted by field staff"
            >
                 <div className="w-full h-[400px] max-2xl:h-[250px] overflow-auto">
                {notifications
                  ?.filter((item: any) => ["Incident"].includes(item.type))
                  .map((notification: any) => (
                    <NotificationCard
                      key={notification.id}
                      data={notification}
                    />
                  ))}
              </div>
            </AllNotification>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notification;
