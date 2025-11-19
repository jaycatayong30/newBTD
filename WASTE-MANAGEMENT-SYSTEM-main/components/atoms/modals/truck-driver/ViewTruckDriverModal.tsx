import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useState } from "react";
export default function ViewTruckDriverModal() {
  const { openAndCloseModal, data } = useModalOpener();
  const [isHide, setIsHide] = useState(false);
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
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">View Truck Driver</h1>
        <p className="text-sm text-llgray">View truck driver info only</p>

        {data.card && (
          <div>
            <h1 className="text-xs text-gray mt-2">Identification Card</h1>
            <img
              src={data.card}
              className="h-[13rem] mt-2 object-cover w-full rounded-md"
              alt=""
            />
          </div>
        )}

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Driver Name</h1>
              <input
                type="text"
                readOnly
                value={data.name}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email Address</h1>
              <input
                type="email"
                readOnly
                value={data.email}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Contact Number</h1>
              <input
                type="number"
                readOnly
                value={data.phone}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Status</h1>
              <input
                type="text"
                readOnly
                value={data.status}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Assigned Truck</h1>
              <input
                type="email"
                readOnly
                value={data.assigned_truck}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">License Number</h1>
              <input
                type="text"
                readOnly
                value={data.license_no}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
            <div className="w-1/2">
              <h1 className="text-xs">Driver Experience</h1>
              <input
                type="text"
                readOnly
                value={data.experience}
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
                readOnly
                value={data.gender}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Birthday</h1>
              <input
                type="text"
                readOnly
                value={data.birthday}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Contact</h1>
              <input
                type="text"
                readOnly
                value={data.emergency_no}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Email</h1>
              <input
                type="text"
                readOnly
                value={data.emergency_email}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Address</h1>
              <input
                type="text"
                readOnly
                value={data.address}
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
            Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
