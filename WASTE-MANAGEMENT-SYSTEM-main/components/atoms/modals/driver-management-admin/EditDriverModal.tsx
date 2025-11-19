
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { EditDriverService } from "@/service/route-service/PUT";
import { handleConfirm, regex, toast } from "@/helper/general";
export default function EditDriverModal() {
  const { openAndCloseModal, data } = useModalOpener();
  const [formData, setData] = useState<any>({
    name: "",
    email: "",
    phone: "",
    license_no: "",
    experience: "",
    address: "",
    gender: "",
    birthday: "",
    emergency_no: "",
    emergency_email: "",
    status: "",
  });

  useEffect(() => {
    setData(data);
  }, []);

  const [isLoading, setIsLoading] = useState(false);

  const handleEdit = async () => {
    const isConfirmed = handleConfirm();

    if (!isConfirmed) {
      return console.log("request canceled");
    }

    if (
      !formData.name ||
      !formData.email ||
      !formData.status ||
      !formData.phone ||
      !formData.address ||
      !formData.experience ||
      !formData.gender ||
      !formData.license_no ||
      !formData.emergency_no ||
      !formData.emergency_email ||
      !formData.birthday
    ) {
      toast("Please fill out all the required fields.");
      return;
    }

    if (!regex.test(formData.email)) {
      toast("Invalid email format.");
      return;
    }

    if (!regex.test(formData.emergency_email)) {
      toast("Invalid emergency email format.");
      return;
    }

    if (formData.phone.length != 11) {
      toast("phone number must be 11 digits.");
      return;
    }

    if (formData.emergency_no.length != 11) {
      toast("emergency number must be 11 digits.");
      return;
    }

    if (formData.password.length < 8) {
      toast("Password must be at least 8 characters long.");
      return;
    }

    setIsLoading(true);
    const res = await EditDriverService(formData);
    setIsLoading(false);
    toast(res.status);
   
    
     if(res.status.includes("successfully")){
      openAndCloseModal("");
    }
  };
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Edit Truck Driver</h1>
        <p className="text-sm text-llgray">View truck driver info only</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Driver Name</h1>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setData({ ...formData, name: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email Address</h1>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setData({ ...formData, email: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Contact Number</h1>
              <input
                type="number"
                value={formData.phone}
                onChange={(e) =>
                  setData({ ...formData, phone: e.target.value })
                }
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
                value={formData.license_no}
                onChange={(e) =>
                  setData({ ...formData, license_no: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
            <div className="w-1/2">
              <h1 className="text-xs">Driver Experience</h1>
              <input
                type="number"
                value={formData.experience}
                onChange={(e) =>
                  setData({ ...formData, experience: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
            <div className="w-1/2">
              <h1 className="text-xs">
                Status{" "}
                <span className="text-llgray text-[10px]">
                  {formData?.status}
                </span>
              </h1>
              <select
                value={formData.status}
                onChange={(e) =>
                  setData({ ...formData, status: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              >
                <option value="Active">Active</option>
                <option value="Offline">Offline</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Gender</h1>
              <select
                value={formData.gender}
                onChange={(e) =>
                  setData({ ...formData, gender: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">
                Birthdate{" "}
                <span className="text-llgray text-[10px]">
                  {formData.birthday}
                </span>
              </h1>
              <input
                type="date"
                onChange={(e) =>
                  setData({ ...formData, birthday: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Contact</h1>
              <input
                type="number"
                value={formData.emergency_no}
                onChange={(e) =>
                  setData({ ...formData, emergency_no: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Email</h1>
              <input
                type="email"
                value={formData.emergency_email}
                onChange={(e) =>
                  setData({ ...formData, emergency_email: e.target.value })
                }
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
          <button
            onClick={() => handleEdit()}
            disabled={isLoading}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Save
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
