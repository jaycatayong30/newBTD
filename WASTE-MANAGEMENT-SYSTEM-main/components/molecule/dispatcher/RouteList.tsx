import React, { useEffect, useState} from "react";
import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
 
import { GetAllRoutes } from "@/service/user-service/GET";
import { exportToCSV } from "@/helper/general";
const RouteList = ({refresh, search} : {refresh : boolean, search : string}) => {
  const { openAndCloseModal } = useModalOpener();
 
    const [routes, setRoutes] = useState<any>([]);
  
      useEffect(() => {
        const GET = async () => {
          const routes = await GetAllRoutes();
          setRoutes(routes);
        };
    
        GET();
    
        return () => {
          console.log("Cleaning up staff");
        };
      }, [refresh]);

  const colorDeterminer = (percentage : string, status : string) => {
     const percentageValue = parseInt(percentage.replace('%', ''));
     if (status == "Assigned" ||  (percentageValue <= 100 && percentageValue >= 88)) {
       return 'text-green bg-green/20 border border-green w-fit h-fit px-2  rounded-full';
     } else if ((percentageValue >= 79 && percentageValue <= 88) || status == "Maintenance") {
       return 'text-orange bg-orange/20 border border-orange w-fit h-fit px-2  rounded-full';
     } else {
       return 'text-red bg-red/20 border border-red w-fit h-fit px-2  rounded-full';
     }
  }

  return (
    <div className="bg-white p-5 w-full rounded-md mt-10 border-dgray/20 border">
      <div className="flex items-center justify-between">
       <div>
           <h1 className="font-semibold text-xl">Collection Routes</h1>
      <p className="text-lgray text-xs">
        Manage and monitor all waste collection routes
      </p>

       </div>
        <button
              onClick={() => exportToCSV(routes, "route-list")}
              className="bg-blue text-white py-1 text-xs px-4 rounded-sm"
            >
              Export
            </button>
      </div>

     <div className="p-5">
  <div className="max-h-[400px] overflow-auto">
    <table className="w-full">
      <thead className="sticky top-0 bg-white">
        <tr className="text-dgray text-sm">
          <th className="text-start font-[400] pb-3">Route</th>
          <th className="text-start font-[400] pb-3">Driver</th>
          <th className="text-start font-[400] pb-3">Truck</th>
          <th className="text-start font-[400] pb-3">Schedule</th>
          <th className="text-start font-[400] pb-3">Efficiency</th>
          <th className="text-start font-[400] pb-3">Status</th>
          <th className="text-start font-[400] pb-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {routes.length > 0 && routes.filter((sched : any) => sched?.route?.toLowerCase().includes(search.toLowerCase())).map((route : any, index : number) => (
          <tr key={index} className="border-b border-dgray/20">
            <td className="py-4 leading-1">
              
          
              <span className="text-dgray font-medium text-xs">{route?.route}</span>
              <br />
              <div className="flex items-center gap-1">
                 <span  className="text-llgray font-medium text-xs">{route.route_id} -</span>
                 
                <span key={index} className="text-llgray font-medium text-xs">{route.assigned_route.length} Routes</span>
            
                
              </div>
            </td>
            <td className="text-dgray text-start text-xs py-4">
              <div className="flex items-center gap-1">
                <Icon icon="material-symbols:account-circle" className="text-lg" />
                {route?.assigned_driver || "No data"}
              </div>
            </td>
            <td className="text-dgray text-start text-xs py-4">
              <div className="flex items-center gap-1">
                <Icon icon="material-symbols:local-shipping" className="text-lg" />
                {route?.assigned_truck || "No data"}
              </div>
            </td>
            <td className="py-4 leading-1">
              <div className="flex items-center gap-1">
                 {route?.schedule?.map((sched : string , index : number) => (
                   <span key={index} className="text-dgray font-medium text-xs">{sched}</span>
                 ))}
              </div>
              <br />
              <div className="flex items-center gap-1">
               
               <span  className="text-llgray font-medium text-xs">{route.time.start} </span>
                 <span  className="text-llgray font-medium text-xs">{route.time.end} </span>
             
              </div>
            </td>
            <td className={`text-dgray text-start text-xs py-4`}>
               {route?.efficiency ?(
                <span className={`${colorDeterminer(route?.efficiency,"")}`}>{route?.efficiency }</span>
               ):(
                 <span>No data</span>
               )
               }
            </td>
            <td className={`text-dgray text-start text-xs py-4`}>
               <span className={`${colorDeterminer("",route?.status)}`}>{route?.status}</span>
            </td>
            <td className="text-dgray text-center text-xs">
              <div className="flex items-center gap-2 justify-start">
                <Icon onClick={() => openAndCloseModal("view_assign_route", route)} icon="carbon:view" className="text-lg cursor-pointer" />
                <Icon onClick={() => openAndCloseModal("edit_assign_route", route)} icon="material-symbols:edit" className="text-lg cursor-pointer" />
             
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

export default RouteList;
