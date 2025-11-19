"use client"
import React, { useState } from 'react'
import Navbar from '../../molecule/Navbar'
import TrucksTable from '@/components/molecule/truck-driver/TruckTable'
import Inputs from '@/components/atoms/Inputs'
import Button from '@/components/atoms/Button'
import useModalOpener from '@/hooks/useModalOpener'
import ViewTruckModal from '@/components/atoms/modals/truck-management/ViewTruckModal'
import WarningTruckModal from '@/components/atoms/modals/truck-management/WarningTruckModal'
const TruckManagement = () => {
  const [refresh, setRefresh] = useState(false);
  const {  modalAtrributes } = useModalOpener();
  const [search, setSearch] = useState("");
  return (
    <div className='h-full w-full select-none'>
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_truck_management" && <ViewTruckModal/>}
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "warning_truck_management" && <WarningTruckModal/>}
      
      <Navbar title="Truck Management" description="Assign trucks to truck drivers" >
        <>
           <Inputs setValue={setSearch}/>
           <Button title="Refresh" icon="material-symbols:refresh"
             createTrigger={() => setRefresh(!refresh)} />

           
        </>
      </Navbar>

     <div className='p-7 w-full'>
         <TrucksTable refresh={refresh} search={search} />
     </div>
    </div>
  )
}

export default TruckManagement;
