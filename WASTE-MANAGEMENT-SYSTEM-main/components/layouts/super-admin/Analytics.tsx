import React, {useState} from 'react'
import Navbar from '@/components/molecule/Navbar'
import BreadCrumbs from '@/components/atoms/BreadCrumbs'
import PopulationAnalysis from '@/components/molecule/analytics/PopulationAnalysis'
 
import CorrelationAnalysis from '@/components/molecule/analytics/CorrelationAnalysis'
import PopulationImpactWasteGeneration from '@/components/molecule/analytics/PopulationImpactWasteGeneration'
import BarangayPopulationWasteAnalysis from '@/components/molecule/analytics/BarangayPopulationWasteAnalysis'
import MonthlyWasteVolumeTrend from '@/components/molecule/analytics/MonthlyWasteVolumeTrend'
import IncidentPatternByTime from '@/components/molecule/analytics/IncidentPatternByTime'
import WasteTypeDistribution from '@/components/molecule/analytics/WasteTypeDistribution'
import WasteTypeDistributionList from '@/components/molecule/analytics/WasteTypeDistributionList'
import PredictionCardWrapper from '@/components/molecule/analytics/PredictionCardWrapper'
 
import EditWaste from '@/components/atoms/modals/analytics/EditWaste'
import Select from '@/components/atoms/Select'
import Button from '@/components/atoms/Button'
import useModalOpener from '@/hooks/useModalOpener'
import TotalTrips from '@/components/molecule/analytics/TotalTrips'
const Analytics = () => {
    const { modalAtrributes } = useModalOpener();
     const [choice, setChoice] = useState("Correlations")
     const selection = ["Correlations","Population Analysis", "Trends & Pattern", "Waste"]
     const [filter, setFilter] = useState("7 days")
  return (
    <div className='w-full h-screen overflow-auto select-none'>
     
    {modalAtrributes.isOpen && modalAtrributes.whatModal == "edit-waste" && <EditWaste/>}
      <Navbar title="Reports" description="Data insights and correlations for waste management optimization" >
          <>
             <Select selection={["7 days", "30 days", "90 days", "365 days"]} setValue={setFilter}/>
             <Button title="Refresh" icon="material-symbols:refresh"
             createTrigger={() => {}} />
             
          </>
      </Navbar>

      <div className='p-7 w-full'>
        <div>
            <BreadCrumbs   choice={choice} setChoice={setChoice} selection={selection}/>
        </div>

        {choice == "Correlations" && (
            <div className='w-full'>
              <CorrelationAnalysis/>
               <PopulationImpactWasteGeneration/>
            </div>
        )}

        {choice == "Population Analysis" && (
            <div className='w-full'>
               <PopulationAnalysis filter={filter}/>
               <BarangayPopulationWasteAnalysis/>
               <TotalTrips/>
            </div>
        )}

        {choice == "Trends & Pattern" && (
             <div className='w-full'>
                <div className='flex items-center gap-2 justify-between w-full'>
                 <MonthlyWasteVolumeTrend filter={filter}/>
                 <IncidentPatternByTime filter={filter}/>
                </div>
                
                <div className='flex items-start mt-4
                 bg-white p-5 rounded-md border-dgray/20 border
                gap-2 justify-center w-full'>
                     <WasteTypeDistribution/>
                     <WasteTypeDistributionList/>
                </div>
             </div>
        )}


        {choice == "Waste" && (
             <div className='w-full'>
                 <PredictionCardWrapper/>
             </div>
        )}
      </div>
    </div>
  )
}

export default Analytics
