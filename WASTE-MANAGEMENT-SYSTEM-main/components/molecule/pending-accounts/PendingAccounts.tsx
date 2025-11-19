import React, {useEffect, useState} from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
 
import { AcceptPendingDriver, RejectPendingDriver } from "@/service/barangay-staff/POST";
import { handleConfirm, toast } from "@/helper/general";
import supabase from "@/hooks/supabase";
const PendingAccounts = ({refresh, search}: {refresh : boolean, search : string}) => {
  const { openAndCloseModal } = useModalOpener();
  const [pendingDrivers, setPendingDriver] = useState<any>([]);

    useEffect(() => {
      const GET = async () => {
        const { data } = await supabase
          .from("users")
          .select("*")
          .eq("isPending", true);
        setPendingDriver(data);
      };
  
      GET();
  
      return () => {
        console.log("Cleaning up staff");
      };
    }, [refresh]);
  
  

    const nameSlicer = (name : string) =>{
    let returnedName = "";
    const slicedName = name.split(" ");
    
    slicedName.map((item)=> (
      returnedName += item.slice(0, 1).toLocaleUpperCase()
    ))

    return returnedName
  }
const [isLoading, setIsLoading] = useState(false);
  const handleApprove = async (id : string) =>{

    
         const isConfirmed = handleConfirm();
        
           
        
            if (!isConfirmed) {
              return console.log("request canceled")
            }
        

    setIsLoading(true);
    const res = await AcceptPendingDriver(id);
    setIsLoading(false);
    toast(res.status);
    openAndCloseModal("");
  }

   const handleDecline = async (id : string) =>{

    
         const isConfirmed = handleConfirm();
        
           
        
            if (!isConfirmed) {
              return console.log("request canceled")
            }
        

    setIsLoading(true);
    const res = await RejectPendingDriver(id);
    setIsLoading(false);
    toast(res.status);
    openAndCloseModal("");
  }

  return (
    <div className="bg-white p-5 w-full rounded-md mt-2 border-dgray/20 border">
      <h1 className="font-semibold text-xl">Pending Accounts</h1>
      <p className="text-lgray text-xs">
        List of pending accounts
      </p>

     <div className="p-5">
  <div className="max-h-[600px] overflow-auto">
    <table className="w-full">
      <thead className="sticky top-0 bg-white">
        <tr className="text-dgray text-sm">
          <th className="text-start font-[400] pb-3">Name</th>
          <th className="text-start font-[400] pb-3">Contact</th>
           <th className="text-start font-[400] pb-3">Truck Company</th>
          <th className="text-start font-[400] pb-3">Position</th>
          <th className="text-start font-[400] pb-3">Status</th>
          <th className="text-start font-[400] pb-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {pendingDrivers.length > 0 && pendingDrivers?.filter((item : any) => item.name.toLowerCase().includes(search.toLowerCase())).map((route : any, index : any) => (
          <tr key={index} className="border-b border-dgray/20">
             
            <td className="py-4 leading-1 flex  items-center gap-2">
              <div className="bg-blue/80 text-white w-8 h-8 flex items-center justify-center text-xs rounded-full">
                {nameSlicer(route.name)}
              </div>
            <div>
               <span className="text-dgray font-medium text-xs">{route.name}</span>
               <br />
               <span className="text-llgray font-medium text-xs">{route.employee_id}</span>
            </div>
            </td>
            <td className="text-dgray text-start text-xs py-4">
              <div className="flex items-center gap-1">
                <Icon icon="mdi:email" className="text-lg" />
                {route.email}
              </div>
                <div className="flex items-center gap-1">
                <Icon icon="material-symbols:call" className="text-lg" />
                {route.phone}
              </div>
            </td>
              <td className="py-4 leading-1">
              <span className="text-llgray font-medium text-xs capitalize">{route?.truck_company}</span>
             
            </td>
            <td className="py-4 leading-1">
              <span className="text-llgray font-medium text-xs capitalize">{route?.position}</span>
             
            </td>
            
            <td className={`text-dgray text-start text-xs py-4 `}>
              <span className="text-red bg-red/20 border border-red w-fit h-fit px-2  rounded-full">
                Pending
              </span>
            </td>
            <td className="text-dgray text-center text-xs">
              <div className="flex items-center gap-2 justify-start">
                <Icon onClick={() => openAndCloseModal(route?.position == "driver" ? 
                  "view_pending_acc" : "view_pending_inspector", route)} icon="carbon:view" className="text-lg cursor-pointer" />
               <button disabled={isLoading} onClick={() => handleDecline(route.id)}>  <Icon icon="hugeicons:delete-02" className="text-lg cursor-pointer" /></button>
               <button disabled={isLoading} onClick={() => handleApprove(route.id)}>  <Icon icon="mdi:check" className="text-lg cursor-pointer" /></button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


    </div>
  );
};

export default PendingAccounts;
