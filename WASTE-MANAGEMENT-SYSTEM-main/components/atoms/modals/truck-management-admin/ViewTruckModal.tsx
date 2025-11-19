
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
export default function ViewTruckModal() {
  const { openAndCloseModal, data } = useModalOpener();
 
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">View Truck</h1>
        <p className="text-sm text-llgray">View new truck</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Truck Name</h1>
              <input
                type="text"
                defaultValue={data?.truck_model}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Plate Number</h1>
              <input
                type="text"
                defaultValue={data?.plate_no}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Maximum Capacity</h1>
              <input
                type="text"
                defaultValue={data?.max_capacity}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

                        <div className="w-1/2">
              <h1 className="text-xs">Truck Status</h1>
              <input
                type="text"
                defaultValue={data?.status}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

           <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Assigned Driver</h1>
              <input
                type="text"
                defaultValue={data?.assigned_driver || "No assigned driver"}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">License Number</h1>
              <input
                type="text"
                defaultValue={data?.license_no || "No data yet"}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs"> Driver Experience</h1>
              <input
                type="text"
                defaultValue={data?.driver_experience || "No data yet"}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs"> Driver Email</h1>
              <input
                type="text"
                defaultValue={data?.driver_email || "No data yet"}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

              <div className="w-1/2">
              <h1 className="text-xs"> Driver Contact</h1>
              <input
                type="text"
                defaultValue={data?.driver_contact || "No data yet"}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          {/* {data?.assigned_route?.length > 0 && (
            <>
             <div className="mt-4">
            <h1 className="text-xs">Barangay to Cover</h1>
            <div className="grid grid-cols-3 gap-2 mt-5">
              {data.assigned_route.map((barangay: any, index : number) => (
                <div key={index} className="flex items-center gap-2">
                  <input type="checkbox" checked className="accent-dgray" />
                  <h1 className="text-xs">{barangay.name}</h1>
                </div>
              ))}
            </div>
          </div>

       
            </>
          )} */}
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
