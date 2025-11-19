import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
export default function ViewRouteModal() {
    const { openAndCloseModal, data } = useModalOpener();
    const day = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",]
 
       
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">View Route</h1>
        <p className="text-sm text-llgray">
          View route only
        </p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Route Name</h1>
              <input
                type="text"
                value={data?.route}
                readOnly
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Start Time</h1>
              <input
                type="text"
                 value={data?.time.start}
                readOnly
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">End Time</h1>
              <input
                type="text"
                 value={data?.time.end}
                readOnly
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

           <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Assigned Driver</h1>
              <input
                type="text"
                readOnly
                value={data?.assigned_driver || "No Driver"}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Assigned Truck</h1>
              <input
                type="text"
                readOnly
                  value={data?.assigned_truck || "No Driver"}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Schedule</h1>
              <input
                type="text"
                readOnly
                value={data?.schedule}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="mt-4">
            <h1 className="text-xs">Covered Barangays</h1>
            <div className="grid grid-cols-3 gap-2 mt-5">
              {data.assigned_route.map((barangay: any, index : number) => (
                <div key={index} className="flex items-center gap-2">
             
                  <h1 className="text-xs">{barangay.name}</h1>
                </div>
              ))}
            </div>
          </div>

        
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
             <button onClick={() => openAndCloseModal("create_route")} className="bg-dgray text-white px-3 py-1.5 rounded-sm ">Back</button>
             
        </div>
      </div>
    </ModalWrapper>
  );
}
