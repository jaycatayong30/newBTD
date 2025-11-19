import React, { useState } from 'react'
 
import Select from '@/components/atoms/Select'
import { filterState, useSetAtom } from '@/helper/atoms'
import Navbar from '@/components/molecule/Navbar'
import TruckLocationMap from '@/components/molecule/map/TruckLocationMap'
 
const TruckLocation = () => {
  
  const setFilterState = useSetAtom<any>(filterState);
 
  return (
    <div className='w-full h-full select-none'>
      <Navbar title="Map View" description="Geographic visualization of waste collection data" >
          <div></div>
      </Navbar>
       <TruckLocationMap/>
    </div>
  )
}

export default TruckLocation
