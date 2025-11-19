import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { GetAllStaffService } from "@/service/user-service/GET";
import { CreateAccountService } from "@/service/barangay-staff/POST";
import { generatePassword, regex, toast } from "@/helper/general";
import supabase from "@/hooks/supabase";
export default function CreateTruckCompModal() {
  const { openAndCloseModal } = useModalOpener();
  const [isHide, setIsHide] = useState(true);

  const [data, setData] = useState<any>({
    employee_id: "",
    position: "truck-company",
    name: "",
    email: "",
    password: "",
    phone: "",
    emergency_no: "",
    emergency_email: "",
    role: "truck-company",
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const GET = async () => {
      const { data: staffs }: any = await supabase
        .from("users")
        .select("employee_id");

      if (!staffs || staffs.length === 0) {
        setData((prevData: any) => ({ ...prevData, employee_id: "TR-1" }));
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

      setData((prevData: any) => ({
        ...prevData,
        employee_id: `TR-${newId}`,
      }));
    };
    GET();
  }, []);

  const handleCreateTruckComp = async () => {
    const password = generatePassword();

    const newData = {
      ...data,
      password,
    };

    if (
      !newData.name ||
      !newData.email ||
      !newData.password ||
      !newData.phone ||
      !newData.emergency_no ||
      !newData.emergency_email
    ) {
      toast("Please fill out all the required fields.");
      return;
    }

    if (!regex.test(newData.email)) {
      toast("Invalid email format.");
      return;
    }

    if (!regex.test(newData.emergency_email)) {
      toast("Invalid emergency email format.");
      return;
    }

    if (newData.phone.length !== 11) {
      toast("Phone number must be 11 digits.");
      return;
    }

    if (newData.emergency_no.length !== 11) {
      toast("Emergency number must be 11 digits.");
      return;
    }

    if (newData.password.length < 8) {
      toast("Password must be at least 8 characters long.");
      return;
    }

    setData(newData);

    setIsLoading(true);
    const res = await CreateAccountService(newData);
    setIsLoading(false);
    toast(res.status);

    if (res.status.includes("successfully")) {
      openAndCloseModal("");
    }
  };
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Create New Truck Company</h1>
        <p className="text-sm text-llgray">Set up a new truck company</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Truck Company Name</h1>
              <input
                type="text"
                value={data?.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email</h1>
              <input
                type="text"
                value={data?.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Contact</h1>
              <input
                type="number"
                value={data?.phone}
                onChange={(e) => setData({ ...data, phone: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Emergency Contact</h1>
              <input
                type="number"
                value={data?.emergency_no}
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
                value={data?.emergency_email}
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
            onClick={() => openAndCloseModal("create_truck_comp")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Cancel
          </button>
          <button
            onClick={handleCreateTruckComp}
            disabled={isLoading}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Create
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
