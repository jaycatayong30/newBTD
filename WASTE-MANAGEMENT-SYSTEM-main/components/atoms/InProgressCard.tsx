import React from 'react'
import { Icon } from '@iconify/react';
const InProgressCard = () => {

const colorDeterminer = (  status : string) => {
     
     if (status == "Critical") {
       return 'text-red bg-red/20 border border-red w-fit h-fit px-2  rounded-full';
     } else if ( status == "High") {
       return 'text-green bg-green/20 border border-green w-fit h-fit px-2  rounded-full';
     } else if ( status == "Medium") {
       return 'text-orange bg-orange/20 border border-orange w-fit h-fit px-2  rounded-full';
     } else {
        return 'border-dgray/40 border rounded-full px-3 bg-white'
     }
  }

  return (
    <div className='bg-white p-3 w-full rounded-md mt-2 border-dgray/20 border'>
    <div className='flex items-start justify-between'>
       <div>
            <div className='flex items-center gap-2 text-xs'>
        <span className='border-dgray/40 border rounded-full px-3 bg-white'>R003</span>
        <span className={`${colorDeterminer("Critical")}`}>Critical</span>
        <span className='text-orange bg-orange/20 border border-orange w-fit h-fit px-2  rounded-full'>In Progress</span>
      </div>
     
      <div className='mt-3 flex flex-col gap-1'>
        <h1 className='text-md font-medium'>Illegal Dumping</h1>
        <p className='text-xs'>Garbage collection missed for 3 consecutive days</p>
        <div className='text-xs text-dgray flex items-center gap-2'>
           <h1 className='flex items-center gap-1'>
             <Icon icon="mdi:location" className='text-dgray text-lg'/> 
            Vacant lot near Mercury Drug, Highway Hills</h1>
           <h1 className='flex items-center gap-1'>
              <Icon icon="mdi:user" className='text-dgray text-lg'/> 
            Assigned to: Enforcement Team B</h1>
        </div>

        
 
      </div>
        </div>


        <div className=' text-white flex items-center gap-2 text-xs '>
            <button className='bg-blue cursor-pointer py-1.5 px-2 rounded-sm flex items-center gap-2'>
             <Icon icon="mdi:user" className='text-white text-lg'/>
            Mark as Resolved</button>
            <Icon icon="mdi:eye" className='text-dgray text-[30px] p-1 cursor-pointer border rounded-md '/>
        </div>
       </div>
    </div>
  )
}

export default InProgressCard
