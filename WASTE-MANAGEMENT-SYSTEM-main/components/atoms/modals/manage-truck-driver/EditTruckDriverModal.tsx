 
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
export default function EditTruckDriverModal() {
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

  const truckName = [
    "Truck 1",
    "Truck 2",
    "Truck 3",
    "Truck 4",
    "Truck 5",
    "Truck 6",
    "Truck 7",
  ];

  const drivers = [
    "Driver 1",
    "Driver 2",
    "Driver 3",
    "Driver 4",
    "Driver 5",
    "Driver 6",
    "Driver 7",
  ];

  const truckStatus = [
    "Available",
    "Unavailable",
    "Maintenance",
    "Out of Service",
  ];

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Edit Truck Driver Assigment</h1>
        <p className="text-sm text-llgray">
          Edit truck driver routes and status
        </p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Driver Name</h1>
              <select className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm">
                {drivers.map((truck: any, index) => (
                  <option key={index}>{truck}</option>
                ))}
              </select>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Driver Status</h1>
              <select className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm">
                {drivers.map((truck: any, index) => (
                  <option key={index}>{truck}</option>
                ))}
              </select>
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

          <button
            onClick={() => openAndCloseModal("add_staff")}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Save
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
