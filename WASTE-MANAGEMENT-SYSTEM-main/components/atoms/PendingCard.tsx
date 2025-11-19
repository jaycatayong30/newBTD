import React from 'react'
import { Icon } from '@iconify/react';
const PendingCard = () => {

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
        <span className={`${colorDeterminer("Medium")}`}>Medium</span>
        <span className='border-dgray/40 border rounded-full px-3 bg-white'>Pending</span>
      </div>
     
      <div className='mt-3 flex flex-col gap-1'>
        <h1 className='text-md font-medium'>Missed Collection</h1>
        <div className='text-xs text-dgray flex items-center gap-2'>
           <h1 className='flex items-center gap-1'>
             <Icon icon="mdi:location" className='text-dgray text-lg'/> 
             Residential Area Zone 2, Poblacion</h1>
           <h1 className='flex items-center gap-1'>
              <Icon icon="mdi:calendar" className='text-dgray text-lg'/> 
            January 1, 2023 at 11:00 AM</h1>
        </div>

        <p className='text-xs'>Garbage collection missed for 3 consecutive days</p>
        <div className='text-xs flex items-center gap-2 text-dgray'>
            <p className='flex items-center gap-1'> <Icon icon="mdi:user" className='text-dgray text-lg'/> 
              Reporter: Ana Dela Cruz (Barangay Staff)</p>
            <p>2 photo(s) attached</p>
        </div>
      </div>
        </div>


        <div className=' text-white flex items-center gap-2 text-xs '>
            <button className='bg-blue cursor-pointer py-1.5 px-2 rounded-sm flex items-center gap-2'>
             <Icon icon="mdi:user" className='text-white text-lg'/>
            Assign Team</button>
            <Icon icon="mdi:eye" className='text-dgray text-[30px] cursor-pointer p-1  border rounded-md '/>
        </div>
       </div>
    </div>
  )
}

export default PendingCard
