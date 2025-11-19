import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { CreateAccountService } from "@/service/barangay-staff/POST";
import { dateFormatter, regex, toast } from "@/helper/general";
import { GetAllStaffService } from "@/service/user-service/GET";
import supabase from "@/hooks/supabase";

export default function CreateBrgStaffModal() {
  const [isLoading, setIsLoading] = useState(false);
  const [isHide, setIsHide] = useState(true);

  const [data, setData] = useState<any>({
    employee_id: "",
    name: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    barangay: "",
    position: "barangay-staff",
    role: "normal",
    gender: "",
    birthday: "",
    emergency_no: "",
    emergency_email: "",
  });

  useEffect(() => {
  const GET = async () => {
     const { data: staffs }: any = await supabase.from("users").select("employee_id");

     
    if (!staffs || staffs.length === 0) {
      setData((prevData: any) => ({ ...prevData, employee_id: "BRG-1" }));
      return;
    }

    const sorted = [...staffs].sort(
      (a: any, b: any) =>
        parseInt(b.employee_id.split("-")[1]) -
        parseInt(a.employee_id.split("-")[1])
    );

    const lastId = sorted[0].employee_id;
    const lastNumber = parseInt(lastId.split("-")[1]) || 0;
    const newId = lastNumber + 1;

    setData((prevData: any) => ({ ...prevData, employee_id: `BRG-${newId}` }));
  };

  GET();
}, []);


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

  const handleCreate = async () => {
    if (
      !data.name ||
      !data.email ||
      !data.phone ||
      !data.password ||
      !data.address ||
      !data.barangay ||
      !data.gender ||
      !data.birthday ||
      !data.emergency_no ||
      !data.emergency_email
    ) {
      toast("Please fill out all the required fields.");
      return;
    }

    if (!regex.test(data.email)) {
      toast("Invalid email format.");
      return;
    }

    if (!regex.test(data.emergency_email)) {
      toast("Invalid emergency email format.");
      return;
    }

    if (data.phone.length != 11) {
      toast("phone number must be 11 digits.");
      return;
    }

    if (data.emergency_no.length != 11) {
      toast("emergency number must be 11 digits.");
      return;
    }

    if (data.password.length < 8) {
      toast("Password must be at least 8 characters long.");
      return;
    }

    setIsLoading(true);
    const res = await CreateAccountService(data);
    setIsLoading(false);
    toast(res.status);

    if (res.status.includes("successfully")) {
      openAndCloseModal("");
    }
  };

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Create New Barangay Staff</h1>
        <p className="text-sm text-llgray">note: all fields are required</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Name</h1>
              <input
                type="text"
                onChange={(e) => setData({ ...data, name: e.target.value })}
                value={data.name}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email</h1>
              <input
                type="text"
                onChange={(e) => setData({ ...data, email: e.target.value })}
                value={data.email}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Phone</h1>
              <input
                type="number"
                onChange={(e) => setData({ ...data, phone: e.target.value })}
                value={data.phone}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Address</h1>
              <input
                type="text"
                onChange={(e) => setData({ ...data, address: e.target.value })}
                value={data.address}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Password</h1>
              <div className="w-full relative">
                <input
                  type={isHide ? "password" : "text"}
                  onChange={(e) =>
                    setData({ ...data, password: e.target.value })
                  }
                  value={data.password}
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
              <select
                onChange={(e) => setData({ ...data, barangay: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              >
                <option value="" disabled selected>
                  Select Barangay
                </option>
                {barangays_pinpoint.map((barangay: any, index) => (
                  <option value={barangay.name} key={index}>
                    {barangay.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex mt-4 items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Gender</h1>
              <select
                onChange={(e) => setData({ ...data, gender: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              >
                <option value="" disabled selected>
                  Select Gender
                </option>
                {["Male", "Female"].map((gender: any, index) => (
                  <option value={gender} key={index}>
                    {gender}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">
                Birthday{" "}
                <span className="text-[10px] text-dgray">{data.birthday}</span>
              </h1>
              <input
                type="date"
                onChange={(e) =>
                  setData({ ...data, birthday: dateFormatter(e.target.value) })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Number</h1>
              <input
                type="number"
                onChange={(e) =>
                  setData({ ...data, emergency_no: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Email</h1>
              <input
                type="text"
                onChange={(e) =>
                  setData({ ...data, emergency_email: e.target.value })
                }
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
            Cancel
          </button>
          <button
            disabled={isLoading}
            onClick={handleCreate}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Create
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
