import { barangays_pinpoint } from "@/helper/constants";
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { dateFormatter, handleConfirm, regex, toast } from "@/helper/general";
import { EditAccountService } from "@/service/barangay-staff/PUT";
export default function EditBrgStaffModal() {
  const [isLoading, setIsLoading] = useState(false);
  const [isHide, setIsHide] = useState(true);

  const [formData, setData] = useState<any>({
    employee_id : "",
    name : "",
    email : "",
    phone : "",
    password : "",
    address : "",
    barangay : "",
    position : "barangay-staff",
    role : "normal",
    gender : "",
    birthday : "",
    emergency_no : "",
    emergency_email : "",
    status : "Active",
  });


  const { openAndCloseModal, data } = useModalOpener();

  useEffect(() => {
    setData(data);
  }, [data]);
 


  const handleEdit=  async () => {

     const ress = handleConfirm();
    
       
    
        if (!ress) {
          return console.log("request canceled")
        }
    

     if (!formData.name || !formData.email || !formData.phone || !formData.password || !formData.address
           || !formData.barangay || !formData.gender || !formData.birthday 
           || !formData.emergency_no || !formData.emergency_email) {
          toast("Please fill out all the required fields.");
          return;
        }

          if (!regex.test(formData.email) ) {
              toast("Invalid email format.");
              return; 
            }
        
            if (!regex.test(formData.emergency_email) ) {
              toast("Invalid emergency email format.");
              return; 
            }
        
            if(formData.phone.length != 11 ) {
              toast("phone number must be 11 digits.");
              return; 
            }
        
            if (formData.emergency_no.length != 11 ) {
              toast("emergency number must be 11 digits.");
              return; 
            }
        
             if(formData.password.length < 8) {
              toast("Password must be at least 8 characters long.");
              return; 
            }

    setIsLoading(true);
    const res = await EditAccountService(formData.id, formData);
    setIsLoading(false);
    toast(res.status);
   
    
    
     if(res.status.includes("successfully")){
      openAndCloseModal("");
    }
  }

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Edit Barangay Staff</h1>
        <p className="text-sm text-llgray">Edit barangay staff</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Name</h1>
              <input
                type="text"
                 onChange={(e) => setData({ ...formData, name: e.target.value })}
                 value={formData.name}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email</h1>
              <input
                type="text"
                onChange={(e) => setData({ ...formData, email: e.target.value })}
                value={formData.email}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Phone</h1>
              <input
                type="number"
                onChange={(e) => setData({ ...formData, phone: e.target.value })}
                value={formData.phone}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Address</h1>
              <input
                type="text"
                onChange={(e) => setData({ ...formData, address: e.target.value })}
                value={formData.address}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Password</h1>
              <div className="w-full relative">
                <input
                  type={isHide ? "password" : "text"}
                  onChange={(e) => setData({ ...formData, password: e.target.value })}
                  value={formData.password}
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
              <select className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm">
                {barangays_pinpoint.map((barangay: any, index) => (
                  <option onClick={() => setData({ ...formData, barangay: barangay.name })} key={index}>{barangay.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex mt-4 items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Gender <span className="text-llgray text-[10px]">{data.gender}</span></h1>
              <select className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm">
               <option value="" disabled selected>Select Gender </option>
              {["Male", "Female"].map((gender: any, index) => (
                  
                  <option onClick={() => setData({ ...formData, gender: gender })} key={index}>{gender}</option>
                ))}
              </select>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Birthdate  <span className="text-llgray text-[10px]">{data.birthday}</span></h1>
              <input
                type="date"
                onChange={(e) => setData({ ...formData, birthday: dateFormatter(e.target.value) })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Number</h1>
              <input
                type="number"
                value={formData.emergency_no}
                onChange={(e) => setData({ ...formData, emergency_no: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Email</h1>
              <input
                type="text"
                value={formData.emergency_email}
                onChange={(e) => setData({ ...formData, emergency_email: e.target.value })}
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
          <button disabled={isLoading} onClick={handleEdit} className="bg-blue text-white px-3 py-1.5 rounded-sm ">
            Save
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
