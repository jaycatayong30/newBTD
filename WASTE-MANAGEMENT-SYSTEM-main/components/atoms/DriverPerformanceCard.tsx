import React from 'react'

const DriverPerformanceCard = ({item} : {item : {driver : string, assignedRoute : string, timestamp : string,    percentage : string}}) => {

 
 const colorDeterminer = (percentage : string ) => {
     const percentageValue = parseInt(percentage.replace('%', ''));
     if (percentageValue >= 89  ) {
       return 'text-green';
     } else if ((percentageValue <= 88 && percentageValue >= 79)  ) {
       return 'text-orange';
     } else  {
       return 'text-red';
     }
  }



  return (
    <div className="bg-white p-3 w-full flex items-center justify-between
     rounded-md mt-2 border-dgray/20 border">
       <div className='text-sm '>
         <h1 className='font-medium'>{item.driver}</h1>
         <p className='text-dgray/70 text-xs'>Last completed: {item.assignedRoute}</p>
       </div>

       <div className='flex flex-col justify-end'>
         <h1 className={`w-full text-end ${colorDeterminer(item.percentage )}`}>{item.percentage}</h1>
          <h1 className={`w-full text-end text-xs mb-2 text-dgray/70`}>{item.timestamp}</h1>
         <div className='bg-dgray/20 rounded-full h-[8px] w-[90px]'>
           <div 
            style={{ width: `${item.percentage}` }}
           className={`h-[8px] transition-all rounded-full bg-blue`}></div>
         </div>
       </div>
    </div>
  )
}

export default DriverPerformanceCard
