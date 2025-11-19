import { ScheduleType } from "@/constant/general";
import { exportToCSV } from "@/helper/general";
import supabase from "@/hooks/supabase";
import { GetAllSchedule } from "@/service/user-service/GET";
import React from "react";
import { useEffect, useState } from "react";
const TruckSchedule = ({ refresh }: { refresh: boolean }) => {
  const [schedule, setSchedules] = useState<any[]>([]);
  const [trucks, setTrucks] = useState<any[]>([]);
  const truck_company = JSON.parse(
    localStorage.getItem("role") || ""
  ).truck_company;
  useEffect(() => {
    const GET = async () => {
      const schedules = await GetAllSchedule();
      setSchedules(schedules);

      const { data }: any = await supabase
        .from("trucks")
        .select("truck_model")
        .eq("truck_company", truck_company);

      data.map((truck: any) => {
        setTrucks((prev) => [...prev, truck.truck_model]);
      });
    };

    GET();

    return () => {
      console.log("Cleaning up schedule");
    };
  }, [refresh]);

  const day = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <div className="bg-white p-5 w-full rounded-md mt-5 border-dgray/20 border">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-xl">Weekly Schedule</h1>
          <p className="text-lgray text-xs">
            Overview of all route schedules for the week
          </p>
        </div>

        <button
          onClick={() => exportToCSV(schedule, "truck-schedule")}
          className="bg-blue text-white py-1 text-xs px-4 rounded-sm"
        >
          Export
        </button>
      </div>

      <div
        className="grid grid-cols-7 gap-2 text-center items-start mt-5 font-medium
       text-black text-sm  w-full"
      >
        {day.map((day, index) => (
          <div key={index}>
            <h1 key={index}>{day}</h1>
            {schedule.length > 0 &&
              schedule
                ?.filter(
                  (sched) =>
                    sched?.schedule?.includes(day) &&
                    trucks.includes(sched.assigned_truck)
                )
                .map((schedule, innerIdx) => (
                  <div
                    key={innerIdx}
                    className="bg-blue/10 text-xs p-2 rounded-sm mt-2 text-start"
                  >
                    <h1 className="font-medium">{schedule.route}</h1>
                    <div className="flex items-center gap-1">
                      <p className="text-dgray">
                        {schedule.assigned_driver || "No Driver"} -
                      </p>
                      <p className="text-dgray">
                        {schedule.assigned_truck || "No Truck"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <p className="text-dgray">{schedule.time.start} -</p>
                      <p className="text-dgray">{schedule.time.end}</p>
                    </div>
                  </div>
                ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TruckSchedule;
