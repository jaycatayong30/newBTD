import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { Icon } from "@iconify/react";

import { useEffect, useState } from "react";
import { EditAccountService } from "@/service/barangay-staff/PUT";
import { dateFormatter, handleConfirm, regex, toast } from "@/helper/general";
export default function EditDispatcherModal() {
  const [isHide, setIsHide] = useState(true);
    const [isLoading, setIsLoading] = useState(false)
  const { openAndCloseModal, data } = useModalOpener();
  const [dataForm, setData] = useState<any>({
    name: "",
    email: "",
    password: "",
    employee_id: "",
    phone :"",
    gender: "",
    birthday: "",
    emergency_no: "",
    emergency_email: "",
    truck_company: "",
    address : "",
    position : "dispatcher"

  });

  useEffect(() => {
    setData(data);
  }, [data]);

  const truckCompany = [
  "Truck Company 1",
  "Truck Company 2",
  "Truck Company 3",
  ];

    const handleEdit=  async () => {

       const ress = handleConfirm();
      
         
      
          if (!ress) {
            return console.log("request canceled")
          }
      

       if (!dataForm.name || !dataForm.email || !dataForm.phone || !dataForm.password || !dataForm.address
                 || !dataForm.gender || !dataForm.birthday 
                 || !dataForm.emergency_no || !dataForm.emergency_email) {
                toast("Please fill out all the required fields.");
                return;
              }
      
                if (!regex.test(dataForm.email) ) {
                    toast("Invalid email format.");
                    return; 
                  }
              
                  console.log(dataForm.emergency_email)
                  if (!regex.test(dataForm.emergency_email) ) {
                    toast("Invalid emergency email format.");
                    return; 
                  }
              
                  if(dataForm.phone.length != 11 ) {
                    toast("phone number must be 11 digits.");
                    return; 
                  }
              
                  if (dataForm.emergency_no.length != 11 ) {
                    toast("emergency number must be 11 digits.");
                    return; 
                  }
              
                   if(dataForm.password.length < 8) {
                    toast("Password must be at least 8 characters long.");
                    return; 
                  }
      
  
      setIsLoading(true);
      const res = await EditAccountService(dataForm.id, dataForm);
      setIsLoading(false);
      toast(res.status);
      openAndCloseModal("");
    }

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Edit Dispatcher</h1>
        <p className="text-sm text-llgray">Edit dispatcher data only</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Name</h1>
              <input
                type="text"
                value={dataForm.name}
                onChange={(e) => setData({ ...dataForm, name: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email</h1>
              <input
                type="text"
                value={dataForm.email}
                onChange={(e) => setData({ ...dataForm, email: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Phone</h1>
              <input
                type="number"
                value={dataForm.phone}
                onChange={(e) => setData({ ...dataForm, phone: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Address</h1>
              <input
                type="text"
                value={dataForm.address}
                onChange={(e) => setData({ ...dataForm, address: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Password</h1>
              <div className="w-full relative">
                <input
                  value={dataForm.password}
                  onChange={(e) => setData({ ...dataForm, password: e.target.value })}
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
              <h1 className="text-xs">Truck Company</h1>
              <select onChange={(e) => setData({ ...dataForm, truck_company: e.target.value })} value={data.truck_company} className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm">
                <option value="" selected disabled>Select Truck Company</option>
                {truckCompany.map((name: any, index) => (
                  <option key={index}>{name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex mt-4 items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Gender</h1>
              <select onChange={(e) => setData({ ...dataForm, gender: e.target.value })} value={data.gender} className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm">
                <option value="" selected disabled>Select Gender</option>
                <option value={"Male"}>Male</option>
                <option value={"Female"}>Female</option>
              </select>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Birthdate <span className="text-llgray text-[10px]">{dataForm.birthday}</span></h1>
              <input
                type="date"
                value={dataForm.birthday}
                onChange={(e) => setData({ ...dataForm, birthday: dateFormatter(e.target.value) })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Number</h1>
              <input
                type="number"
                value={dataForm.emergency_no}
                onChange={(e) => setData({ ...dataForm, emergency_no: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Email</h1>
              <input
                type="text"
                value={dataForm.emergency_email}
                onChange={(e) => setData({ ...dataForm, emergency_email: e.target.value })}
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
            onClick={() => handleEdit()}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Save
          </button>
         
        </div>
      </div>
    </ModalWrapper>
  );
}
