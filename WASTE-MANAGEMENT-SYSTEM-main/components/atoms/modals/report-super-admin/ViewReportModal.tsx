import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
export default function ViewReportModal() {
    const { openAndCloseModal } = useModalOpener();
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
        <h1 className="text-lg">Create New Route</h1>
        <p className="text-sm text-llgray">
          Set up a new collection route only
        </p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Route Name</h1>
              <input
                type="text"
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Start Time</h1>
              <input
                type="time"
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">End Time</h1>
              <input
                type="time"
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="mt-4">
            <h1 className="text-xs">Barangay to Cover</h1>
            <div className="grid grid-cols-3 gap-2 mt-5">
              {barangays_pinpoint.map((barangay: any, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input type="checkbox" className="accent-dgray" />
                  <h1 className="text-xs">{barangay.name}</h1>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <h1 className="text-xs">Operation Days</h1>
            <div className="grid grid-cols-3 gap-2 mt-5">
              {day.map((day: any, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input type="checkbox" className="accent-dgray" />
                  <h1 className="text-xs">{day}</h1>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
             <button onClick={() => openAndCloseModal("view_truck")} className="bg-dgray text-white px-3 py-1.5 rounded-sm ">Cancel</button>
            <button className="bg-blue text-white px-3 py-1.5 rounded-sm ">Create</button>
        </div>
      </div>
    </ModalWrapper>
  );
}
