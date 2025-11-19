import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
 
export default function ViewDriverModal() {
  const { openAndCloseModal, data } = useModalOpener();

  
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">View Truck Driver</h1>
        <p className="text-sm text-llgray">View truck driver info only</p>

  {data.card && (
           <div>
          <h1 className="text-xs text-gray mt-2">Identification Card</h1>
          <img src={data.card} className="h-[13rem] mt-2 object-cover w-full rounded-md" alt="" />
        </div>
        )}
        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Driver Name</h1>
              <input
                type="text"
                defaultValue={data?.name}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email Address</h1>
              <input
                type="email"
                defaultValue={data?.email}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Contact Number</h1>
              <input
                type="number"
                defaultValue={data?.phone}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">License Number</h1>
              <input
                type="text"
                defaultValue={data?.license_no}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
            <div className="w-1/2">
              <h1 className="text-xs">Driver Experience</h1>
              <input
                type="number"
                defaultValue={data?.experience}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Gender</h1>
              <input
                type="text"
                defaultValue={data?.gender}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Birthday</h1>
              <input
                type="text"
                defaultValue={data?.birthday}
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
                type="email"
                defaultValue={data?.emergency_email}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("view_truck_driver")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Back
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
