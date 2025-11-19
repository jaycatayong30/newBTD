import React from 'react'

const EmergencyHistory = ({data} : any) => {
    
  const dateFormatter = (date: any) => {
    const options: any = { year: "numeric", month: "long", day: "numeric" };
    return new Date(date).toLocaleDateString("en-US", options);
  };
 
  return (
    <div className='bg-white rounded-md w-full mt-5 border-dgray/20 border p-7'>
      <div>
           <h1 className="font-semibold text-xl">
            Emergency History
           </h1>
           <p className="text-lgray text-xs">
            Past emergency incidents and responses
           </p>
         </div>


         <div className="max-h-[450px] mt-7 overflow-auto">
             <table className="w-full">
               <thead className="sticky top-0 bg-white">
                 <tr className="text-dgray text-sm">
                 
                   <th className="text-start font-[400] pb-3">Driver & Truck</th>
                   <th className="text-start font-[400] pb-3">Type</th>
                   <th className="text-start font-[400] pb-3">Location</th>
                   <th className="text-start font-[400] pb-3">Time</th>
              
                   <th className="text-start font-[400] pb-3">Status</th>
                 </tr>
               </thead>
         
               <tbody>
                 {data.filter((route : any) => route.isResolved).map((route : any, index: any) => (
                   <tr key={index} className="border-b border-dgray/20">
                     
                     <td className="py-4 leading-1">
                        <div className="leading-1">
                         <span className="text-dgray font-medium text-xs">{route.driver}</span>
                         <br />
                         <span className="text-llgray font-medium text-xs">{route.truck} </span>
                       </div>
                     </td>
                     <td className="text-dgray text-start text-xs py-4">
                         <span className="text-dgray font-medium text-xs">{route.incident}</span>
                     </td>
                     <td className="text-dgray text-start text-xs py-4">
                        <span className="text-dgray font-medium text-xs">{`${route.coord.latitude}, ${route.coord.longitude}`}</span>
                     </td>
                    <td className="py-4 leading-1">
                        <span className="text-dgray font-medium text-xs">{dateFormatter(route.created_at)}</span>
                     </td>
                    
                     <td className={`text-dgray text-start text-xs py-4`}>
                       <span className={`bg-green/20 text-green border border-green px-3 rounded-full`}>Resolved</span>
                     </td>
                      
                     
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
    </div>
  )
}

export default EmergencyHistory
