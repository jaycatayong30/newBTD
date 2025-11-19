import { barangays_predefined } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { CreateRouteService } from "@/service/route-service/POST";
import { GetAllRouteIdService } from "@/service/route-service/GET";
import { toast } from "@/helper/general";
import supabase from "@/hooks/supabase";
export default function CreateRouteModal() {
  const [isLoading, setIsLoading] = useState(false);
  const [district, setDistrict] = useState("");
  const [type, setType] = useState("");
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
  });

 useEffect(() => {
  const GET = async () => {
    const { data: routeId }: any = await supabase.from("routes").select("route_id");

    if (!routeId || routeId.length === 0) {
      setData((prev: any) => ({ ...prev, route_id: "R-1" }));
      return;
    }

    const sorted = [...routeId].sort(
      (a: any, b: any) =>
        parseInt(b.route_id.split("-")[1]) -
        parseInt(a.route_id.split("-")[1])
    );

    const lastId = sorted[0].route_id;
    const lastNumber = parseInt(lastId.split("-")[1]) || 0;
    const newId = lastNumber + 1;

    setData((prev: any) => ({ ...prev, route_id: `R-${newId}` }));
  };

  GET();
}, []);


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

  const { openAndCloseModal } = useModalOpener();
  const day = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleAddSchedule = (day: string) => {
    setData((prevData: any) => {
      const alreadyExists = prevData?.schedule?.some(
        (sched: any) => sched == day
      );

      return {
        ...prevData,
        schedule: alreadyExists
          ? prevData.schedule.filter((route: any) => route.name != day)
          : [...(prevData.schedule || []), day],
      };
    });
  };

  useEffect(() => {
    setData((prevData: any) => ({
      ...prevData,
      route: `${district} - ${type}`,
    }));
  }, [district, type]);

  const handleCreate = async () => {
    if (data.schedule.length <= 0 || !data.route) {
      toast("Please fill out all the required fields.");
      return;
    }

    if (data.assigned_route.length <= 0 || !data.time.start || !data.time.end) {
      toast("Please fill out all the required fields.");
      return;
    }

    setIsLoading(true);
    const response = await CreateRouteService(data);
    toast(response.status);
    setIsLoading(false);

    if (response.status.includes("successfully")) {
      openAndCloseModal("");
    }
  };

  console.log(data);

  return (
    <ModalWrapper>
      <div className="w-[500px] h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Create New Route</h1>
        <p className="text-sm text-llgray">
          Set up a new collection route only
        </p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">
                Start Time{" "}
                <span className="text-dgray text-[10px]">
                  {data.time.start}
                </span>
              </h1>
              <input
                type="time"
                onChange={(e) => handleAddTime(e.target.value, "start")}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">
                End Time{" "}
                <span className="text-dgray text-[10px]">{data.time.end}</span>
              </h1>
              <input
                onChange={(e) => handleAddTime(e.target.value, "end")}
                type="time"
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="mt-2 w-full flex items-center gap-3">
            <div className="w-full">
              <h1 className="text-xs">Select District</h1>
              <div className="  gap-2 mt-2">
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
                  name=""
                  id=""
                >
                  <option value="" selected disabled>
                    Select District
                  </option>
                  <option value="District 1">District 1</option>
                  <option value="District 2">District 2</option>
                </select>
              </div>
            </div>

            <div className="w-full">
              <h1 className="text-xs">Select Type</h1>
              <div className=" gap-2 mt-2">
                <select
                  onChange={(e) => setType(e.target.value)}
                  value={type}
                  className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
                  name=""
                  id=""
                >
                  <option value="" selected disabled>
                    Select Type
                  </option>
                  <option value="Main Roads">Main Roads</option>
                  <option value="Evening Collection">Evening Collection</option>
                  <option value="Mopping">Mopping Barangay</option>
                  <option value="Barangay Collection">Collection</option>
                </select>
              </div>
            </div>
          </div>

          <div className="w-full mt-2">
            <h1 className="text-xs">Select Route</h1>
            <div className=" gap-2 ">
              <select
                onChange={(e) =>
                  setData({
                    ...data,
                    assigned_route: [JSON.parse(e.target.value)],
                  })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              >
                <option value="" disabled selected>
                  Select Route
                </option>

                {barangays_predefined
                  .filter((barangay) => barangay.district === district)
                  .flatMap((barangay) =>
                    barangay.coords.map((place) => (
                      <option key={place.name} value={JSON.stringify(place)}>
                        {place.name}
                      </option>
                    ))
                  )}
              </select>
            </div>
          </div>

          <div className="mt-2">
            <h1 className="text-xs">Operation Days</h1>
            <div className="grid grid-cols-3 gap-2 mt-4">
              {day.map((day: any, index) => (
                <div
                  onClick={() => handleAddSchedule(day)}
                  key={index}
                  className="flex items-center gap-2"
                >
                  <input type="checkbox" className="accent-dgray" />
                  <h1 className="text-xs">{day}</h1>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Cancel
          </button>
          <button
            disabled={isLoading}
            onClick={() => handleCreate()}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Create
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
