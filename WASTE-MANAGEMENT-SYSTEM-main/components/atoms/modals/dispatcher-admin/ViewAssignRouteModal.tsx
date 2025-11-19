import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import supabase from "@/hooks/supabase";
export default function ViewAssignRouteModal() {
  const { openAndCloseModal, data } = useModalOpener();
  const [formData, setData] = useState<any>({});
  const day = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  useEffect(() => {
    const GET = async () => {
      const { data : truck, __ }: any = await supabase
        .from("trucks")
        .select("plate_no ,max_capacity ,status")
        .eq("truck_model", data.assigned_truck);

        
      setData(truck[0]);
    };
    GET();
  }, []);


 
 

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">View Assigned Route</h1>
        <p className="text-sm text-llgray">View assigned route</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Truck Model</h1>
              <input
                type="text"
                defaultValue={data?.assigned_truck}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Plate Number</h1>
              <input
                type="text"
                defaultValue={formData?.plate_no  }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Maximum Capacity</h1>
              <input
                type="text"
                defaultValue={formData?.max_capacity }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Truck Status</h1>
              <input
                type="text"
                defaultValue={formData?.status}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Assigned Driver</h1>
              <input
                type="text"
                defaultValue={data?.assigned_driver}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Time</h1>
              <input
                type="text"
                defaultValue={`${data?.time.start} - ${data?.time.end}`}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="mt-4">
            <h1 className="text-xs">Assigned Location</h1>
            <div className="grid grid-cols-3 mt-2">
              {data?.assigned_route.map((item: any, index: number) => (
                <div className="flex items-center gap-2 mt-1" key={index}>
                  <input type="checkbox" checked className="accent-dgray" />
                  <p key={index} className="text-xs">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("add_staff")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Back
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
