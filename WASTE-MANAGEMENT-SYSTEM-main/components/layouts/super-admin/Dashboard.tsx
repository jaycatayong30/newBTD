import React, { useState } from 'react'
import Navbar from '@/components/molecule/Navbar'
import CardWrapper from '@/components/molecule/dashboard/CardWrapper'
import WeeklyCollectionPeformance from '@/components/molecule/dashboard/WeeklyCollectionPeformance'
import WasteVolumeTrend from '@/components/molecule/dashboard/WasteVolumeTrend'
import WasteComposition from '@/components/molecule/dashboard/WasteComposition'
import Button from '@/components/atoms/Button'
import Select from '@/components/atoms/Select'

const Dashboard = () => {
    const [filteredRoutes, setFilteredRoutes] = useState<any>("");

  return (
     <div className='w-full h-screen overflow-auto select-none'>
      <Navbar title="Dashboard Overview"
       description="Real-time solid waste monitoring for Mandaluyong City">
          <>
             <Select selection={["7 days", "30 days", "90 days", "365 days"]} setValue={setFilteredRoutes}/>
             <Button title="Refresh" icon="material-symbols:refresh"
            createTrigger={() => {}} />
             
          </>
      </Navbar>
      
      <div className='p-7'>
          <CardWrapper/>

          <div className='flex items-center justify-between gap-2'>
            <WeeklyCollectionPeformance filter={filteredRoutes}/>
            <WasteComposition filter={filteredRoutes}/>
            <WasteVolumeTrend filter={filteredRoutes}/>
          </div>

        
      </div>

    </div>
  )
}

export default Dashboard
