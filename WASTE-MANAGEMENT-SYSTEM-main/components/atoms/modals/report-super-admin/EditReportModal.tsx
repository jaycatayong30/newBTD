import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { GetAllRouteIdService } from "@/service/route-service/GET";
import { handleConfirm, toast } from "@/helper/general";
import { CreateRouteService } from "@/service/route-service/POST";
import { scheduler } from "node:timers/promises";
import supabase from "@/hooks/supabase";
export default function EditReportModal() {
  const day = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const { openAndCloseModal, data: oldData } = useModalOpener();
  const [data, setData] = useState<any>({
    route: "",
    assigned_route: [],
    schedule: [],
    time: {
      start: "",
      end: "",
    },
    status: "Not Assigned",
    route_id: "",
    emergency_id : ""
  });

  useEffect(() => {
    if (oldData) {
      setData((prevData: any) => ({
        ...prevData,
        assigned_route: [{ name: "Emergency Trip", coords: [oldData.coord] }],
        schedule: day,
        emergency_id : oldData.id
      }));
    }
  }, [oldData]);

  const formatTo12Hour = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    return `${formattedHours}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  };

  const handleAddTime = (time: string, name: "start" | "end") => {
    setData((prevData: any) => ({
      ...prevData,
      time: {
        ...prevData.time,
        [name]: formatTo12Hour(time),
      },
    }));
  };

  useEffect(() => {
    const GET = async () => {
      const routeId = await GetAllRouteIdService();
      console.log(routeId);
      if (!routeId || routeId.length === 0) {
        setData((prev: any) => ({ ...prev, route_id: "R-1" }));
      } else {
        const sorted = routeId.sort(
          (a: any, b: any) =>
            parseInt(b.route_id.split("-")[1]) -
            parseInt(a.route_id.split("-")[1])
        );
        const lastId = sorted[0].route_id.split("-")[1];
        setData((prev: any) => ({
          ...prev,
          route_id: `R-${Number(lastId) + 1}`,
        }));
      }
    };
    GET();
  }, []);
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async () => {

    

    if (data.schedule.length <= 0 || !data.route) {
      toast("Please fill out all the required fields.");
      return;
    }

      const isConfirmed = handleConfirm();
    
        if (!isConfirmed) {
          return console.log("request canceled");
        }

    if (data.assigned_route.length <= 0 || !data.time.start || !data.time.end) {
      toast("Please fill out all the required fields.");
      return;
    }

    await supabase.from("reports").update({
      status : "In Progress",
    }).eq("id", oldData.id)

    const { error } = await supabase
      .from("notification")
      .insert({
        status: "Emergency",
        isUnread: true,
        type: "Emergency",
        title: "Emergency Trip Created",
        description: `New emergency trip for ${data.route} ${oldData.coord.latitude, oldData.coord.longitude} has been created. Please assign it immediately.`,
        reporter: "Admin Head",
      });

      if(error){
        console.log(error)
      }

    setIsLoading(true);
    const response = await CreateRouteService(data);
    toast(response.status);
    setIsLoading(false);
  
    
     if(response.status.includes("successfully")){
      openAndCloseModal("");
    }
  };

 
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Create Emergency Trip</h1>
        <p className="text-sm text-llgray">
          Create special trip for emergency waste collection
        </p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Route Name</h1>
              <input
                onChange={(e) =>
                  setData((prevData: any) => ({
                    ...prevData,
                    route: e.target.value,
                  }))
                }
                value={data.route}
                type="text"
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Start Time</h1>
              <input
                onChange={(e) => handleAddTime(e.target.value, "start")}
                type="time"
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">End Time</h1>
              <input
                onChange={(e) => handleAddTime(e.target.value, "end")}
                type="time"
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Back
          </button>
          <button
            disabled={isLoading}
            onClick={handleCreate}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Create
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
