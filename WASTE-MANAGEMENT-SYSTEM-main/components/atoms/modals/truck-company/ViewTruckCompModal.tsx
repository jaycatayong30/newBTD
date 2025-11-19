import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
export default function ViewTruckCompModal() {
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
         <h1 className="text-lg">View Truck Company</h1>
        <p className="text-sm text-llgray">
        view truck company
        </p>


        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Truck Company Name</h1>
              <input
                type="text"
                defaultValue={data?.name}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email</h1>
              <input
                type="text"
                defaultValue={data?.email}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Contact</h1>
              <input
                type="text"
                defaultValue={data?.phone}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

           <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Password</h1>
              <input
                type="text"
                defaultValue={data?.password}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Contact</h1>
              <input
                type="text"
                defaultValue={data?.emergency_no}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Email</h1>
              <input
                type="text"
                defaultValue={data?.emergency_email}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

 

           
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
             <button onClick={() => openAndCloseModal("create_truck_comp")} className="bg-dgray text-white px-3 py-1.5 rounded-sm ">Cancel</button>
           
        </div>
      </div>
    </ModalWrapper>
  );
}
