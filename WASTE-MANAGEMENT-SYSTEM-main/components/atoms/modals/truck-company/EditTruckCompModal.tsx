 
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { EditAccountService } from "@/service/barangay-staff/PUT";
import { handleConfirm, regex, toast } from "@/helper/general";
import { Icon } from "@iconify/react";
export default function EditTruckCompModal() {
    const { openAndCloseModal, data } = useModalOpener();
    const [isLoading, setIsLoading] = useState(false);
const [isHide, setIsHide] = useState(true);
    const [formData, setData] = useState<any>({
       name: "",
    email: "",
    password: "",
    phone: "",
    emergency_no: "",
    emergency_email: "",
    });

    useEffect(() => {
      setData(data);
    }, [data]);

    const day = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",]

  const handleCreateTruckComp = async () => {

     const ress = handleConfirm();
    
       
    
        if (!ress) {
          return console.log("request canceled")
        }
    

     if (
       !formData.name ||
       !formData.email ||
       !formData.password ||
       !formData.phone ||
       !formData.emergency_no ||
       !formData.emergency_email
     ) {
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
     const res = await EditAccountService(data.id, formData);
     setIsLoading(false);
     toast(res.status);
     

     
     if(res.status.includes("successfully")){
      openAndCloseModal("");
    }
   };
       
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
         <h1 className="text-lg">Edit Truck Company</h1>
        <p className="text-sm text-llgray">
        edit truck company
        </p>


        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Truck Company Name</h1>
              <input
                 value={formData.name}
                 onChange={(e) => setData({ ...formData, name: e.target.value })}
                type="text"
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email</h1>
              <input
                type="text"
                value={formData.email}
                onChange={(e) => setData({ ...formData, email: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Contact</h1>
              <input
                type="number"
                value={formData.phone}
                onChange={(e) => setData({ ...formData, phone: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

           <div className="flex items-center mt-4 gap-2 w-full">
<div className="w-1/2">
              <h1 className="text-xs">Password</h1>
              <div className="w-full relative">
                <input

                  value={formData.password}
                  onChange={(e) => setData({...formData, password : e.target.value})}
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
              <h1 className="text-xs">Emergency Contact</h1>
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
             <button onClick={() =>  openAndCloseModal("")} className="bg-dgray text-white px-3 py-1.5 rounded-sm ">Back</button>
             <button disabled={isLoading} onClick={() =>  handleCreateTruckComp()} className="bg-blue text-white px-3 py-1.5 rounded-sm ">Save</button>
          
        </div>
      </div>
    </ModalWrapper>
  );
}
