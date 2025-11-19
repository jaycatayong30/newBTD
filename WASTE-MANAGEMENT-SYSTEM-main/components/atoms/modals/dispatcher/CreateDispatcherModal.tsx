import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { Icon } from "@iconify/react";

import { useEffect, useState } from "react";
import { GetAllStaffService } from "@/service/user-service/GET";
import { dateFormatter, generatePassword, regex, toast } from "@/helper/general";
import { CreateAccountService } from "@/service/barangay-staff/POST";
import supabase from "@/hooks/supabase";
 


export default function CreateDispatcherModal() {
  const [isHide, setIsHide] = useState(true);
  const { openAndCloseModal } = useModalOpener();
  const [isLoading, setIsLoading] = useState(false);
  const [truck, setTruck] = useState([]);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    employee_id: "",
    phone: "",
    gender: "",
    birthday: "",
    emergency_no: "",
    emergency_email: "",
    address: "",
    position: "dispatcher",
    role: "dispatcher",
  });

useEffect(() => {
  const GET = async () => {
  
  const { data: dispatchers }: any = await supabase.from("users").select("employee_id");

    if (!dispatchers || dispatchers.length === 0) {
      setData((prevData: any) => ({ ...prevData, employee_id: "DIS-1" }));
      return;
    }

    const sorted = [...dispatchers].sort(
      (a: any, b: any) =>
        parseInt(b.employee_id.split("-")[1]) -
        parseInt(a.employee_id.split("-")[1])
    );

    const lastId = sorted[0].employee_id;
    const lastNumber = parseInt(lastId.split("-")[1]) || 0;
    const newId = lastNumber + 1;

    setData((prevData: any) => ({ ...prevData, employee_id: `DIS-${newId}` }));
  };

  GET();
}, []);

 
   const createDispatcher = async () => {
  const password = generatePassword();

 
  const newData = {
    ...data,
    password,
  };

 
  if (
    newData.name === "" ||
    newData.email === "" ||
    newData.password === "" ||
    newData.phone === "" ||
    newData.gender === "" ||
    newData.birthday === "" ||
    newData.emergency_no === "" ||
    newData.emergency_email === ""
  )
    return toast("Please fill out all the required fields.");

  if (!regex.test(newData.email)) {
    toast("Invalid email format.");
    return;
  }

  if (!regex.test(newData.emergency_email)) {
    toast("Invalid emergency email format.");
    return;
  }

  if (newData.phone.length != 11) {
    toast("Phone number must be 11 digits.");
    return;
  }

  if (newData.emergency_no.length != 11) {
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
        <h1 className="text-lg">Create Dispatcher</h1>
        <p className="text-sm text-llgray">* note all fields are required</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Name</h1>
              <input
                type="text"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email</h1>
              <input
                type="text"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Phone</h1>
              <input
               type="number"
                value={data.phone}
                onChange={(e) => setData({ ...data, phone: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Address</h1>
              <input
                type="text"
                value={data.address}
                onChange={(e) => setData({ ...data, address: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

             <div className="w-1/2">
              <h1 className="text-xs">Gender</h1>

              <select
                value={data.gender}
                onChange={(e) => setData({ ...data, gender: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              >
                <option value="" selected disabled>
                  Select Gender
                </option>
                <option value={"Male"}>Male</option>
                <option value={"Female"}>Female</option>
              </select>
            </div>


            
          </div>

          <div className="flex mt-4 items-center gap-2 w-full">
            

            <div className="w-1/2">
              <h1 className="text-xs">Birthdate</h1>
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
                value={data.emergency_no}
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
                value={data.emergency_email}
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
            Back
          </button>
          <button
            disabled={isLoading}
            onClick={createDispatcher}
            className="bg-blue text-white px-3 hover:bg-blue/80 py-1.5 rounded-sm "
          >
            Create
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
