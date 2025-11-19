import React, { useState } from 'react'
import MapGeotagger from '@/components/molecule/map/MapGeotagger'
import Select from '@/components/atoms/Select'
import { filterState, useSetAtom } from '@/helper/atoms'
import Navbar from '@/components/molecule/Navbar'
import TruckLocationMap from '@/components/molecule/map/TruckLocationMap'
import IncidentMap from '@/components/molecule/map/IncidentMap'
import Heatmap from '@/components/molecule/map/Heatmap'
const Map = () => {
  const [map, setMap] = useState<any>("Waste Collection");
  const setFilterState = useSetAtom<any>(filterState);
 
  return (
    <div className='w-full h-full select-none'>
      <Navbar title="Map View" description="Geographic visualization of waste collection data" >
          <>
             <Select selection={["7 days", "30 days", "90 days", "365 days"]} setValue={setFilterState}/>
             <Select selection={["Waste Collection", "Incidents", 
              "Truck Locations", "Heatmap"]} setValue={setMap}/>
          </>
      </Navbar>
     {map == "Waste Collection" && <MapGeotagger/>}
     {map == "Incidents" && <IncidentMap/>}
     {map == "Truck Locations" && <TruckLocationMap/>}
     {map == "Heatmap" && <Heatmap/>}
    </div>
  )
}

export default Map
