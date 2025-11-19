import supabase from '@/hooks/supabase';
import React, { useEffect, useState } from 'react'

const WasteTypeDistributionList = () => {

   const [waste, setWaste] = useState<any>({
      organic: "",
      recyclable: "",
      residual: "",
      hazardous: "",
      electronic: "",
      non_recyclable: "",
    });
  
     useEffect(() => {
      const GET = async () => {
        const { data, error } = await supabase
          .from("waste_composition")
          .select("waste, created_at")
          .order("created_at", { ascending: false })  
          .limit(1)  
          .single();  
    
        if (error) {
          console.error("Error fetching latest waste data:", error);
          return;
        }
    
        if (data && data.waste) {
          setWaste(data.waste);
        }
      };
    
      GET();
    }, []);

    const data = [
        {type : "Recyclable", volume : waste.recyclable,  }, 
        {type : "Hazardous", volume : waste.hazardous },
        {type : "Organic", volume : waste.organic },
        {type : "Residual", volume : waste.residual },
        {type : "Electronic", volume : waste.electronic }
    ]

    const colorDeterminer = (type : string ) => {
        
        if (type == "Recyclable") {
          return 'bg-green';
        } 
        else if (type === "Organic") {
          return 'bg-yellow-500';
        }
        else if (type === "Hazardous") {
          return 'bg-orange';
        }
        else if (type === "Residual") {
          return 'bg-dgray';
        }
         else if (type === "Electronic") { 
          return 'bg-blue';
        } 
        else {
          return 'bg-red';
        }
     }

  return (
    <div className='w-1/2'>
       {data.map((item, index) => (
            <div key={index} className='bg-white p-3 mt-2 w-full rounded-md 
            flex items-center justify-between border-dgray/20 border'>
            <div className='flex items-center gap-2'>
                 <span className={`${colorDeterminer(item.type)} h-3 w-3 rounded-sm`}>.</span>
                 <h1 className='text-sm'>{item.type}</h1>
            </div>
            <div className='text-xs text-end'>
                 <h1 className='text-sm'>{item.volume} kg</h1>
                 
            </div>
           </div>
       ))}
    </div>
  )
}

export default WasteTypeDistributionList
