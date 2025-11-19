import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { Icon } from "@iconify/react";

import { useState } from "react";
import { dateFormatter } from "@/helper/general";
export default function ViewInspectorModal() {
  const [isHide, setIsHide] = useState(false);
  const { openAndCloseModal , data } = useModalOpener();
   

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">View Inspector </h1>
        <p className="text-sm text-llgray">View inspector data only</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Name</h1>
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
              <h1 className="text-xs">Phone</h1>
              <input
                type="text"
                defaultValue={data?.phone}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Address</h1>
              <input
                type="text"
                defaultValue={data?.address}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Password</h1>
              <div className="w-full relative">
                <input
                  defaultValue={data?.password}
                  type={isHide ? "password" : "text"}
                  className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
                />
                <Icon
                  onClick={() => setIsHide(!isHide)}
                  className="absolute text-xl cursor-pointer 
                               right-2  top-[1.5rem] -translate-y-1/2 text-dgray"
                  icon={
                    isHide ? "iconamoon:eye-light" : "iconamoon:eye-off-thin"
                  }
                />
              </div>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Barangay</h1>
             <input
                type="text"
                defaultValue={data?.barangay}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex mt-4 items-center gap-2 w-full">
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
                defaultValue={dateFormatter(data?.birthday)}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Number</h1>
              <input
                type="number"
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
          <button
            onClick={() => openAndCloseModal("")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Back
          </button>

 
         
        </div>
      </div>
    </ModalWrapper>
  );
}
