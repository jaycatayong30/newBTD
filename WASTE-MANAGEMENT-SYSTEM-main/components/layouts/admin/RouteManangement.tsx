"use client"
import React, { useEffect, useState } from 'react'
import Navbar from '../../molecule/Navbar'
import BreadCrumbs from '@/components/atoms/BreadCrumbs'
import Routes from '@/components/molecule/route-management/Routes'
import CollectionRoutes from '@/components/molecule/route-management/CollectionRoutes'
import TruckSchedule from '@/components/molecule/route-management/TruckSchedule'
import Button from '../../atoms/Button'
import Inputs from '@/components/atoms/Inputs'
 
import CreateRouteModal from '@/components/atoms/modals/route-management/CreateRouteModal'
import ViewRouteModal from '@/components/atoms/modals/route-management/ViewRouteModal'
import useModalOpener from '@/hooks/useModalOpener'
import EditRouteModal from '@/components/atoms/modals/route-management/EditRouteModal'
const RouteManangement = () => {
  const [choice, setChoice] = useState("Routes")
  const selection = ["Routes","Schedule"]
  const {openAndCloseModal, modalAtrributes} =useModalOpener()
  const [refresh, setRefresh] = useState(
    {
      routes : false,
      schedule : false,
      performance : false
    }
  );

  const [search, setSearch] = useState("");

  useEffect(() => {
    if(refresh.routes){
      setRefresh({...refresh, routes : !refresh.routes});
    }
    if(refresh.schedule){
      setRefresh({...refresh, schedule : !refresh.schedule});
    }
    if(refresh.performance){
      setRefresh({...refresh, performance : !refresh.performance});
    }
  }, [choice])
 
   
  return (
    <div className='h-full w-full select-none'>
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "create_route" && <CreateRouteModal/>}
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_route" && <ViewRouteModal/>}
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "edit_route" && <EditRouteModal/>}

      <Navbar title="Route Management" description="Manage collection routes and truck driver schedules" >
         <>
           <Inputs setValue={setSearch}/>
           <Button title="Refresh" icon="material-symbols:refresh"
             createTrigger={() =>  setRefresh({...refresh, routes : !refresh.routes})} />
            <Button title="Create Route" icon="mdi:add"
              btnStyle='bg-black/80 text-white hover:bg-black/90'
             createTrigger={() => openAndCloseModal("create_route")} />
          </>
      </Navbar>
       <div  className='p-7 w-full'>
         <BreadCrumbs   choice={choice} setChoice={setChoice} selection={selection}/>
         
         {choice == "Routes" && 
         <div className='w-full'>
          <Routes/>
          <CollectionRoutes refresh={refresh.routes} search={search}/>
         </div>}

         {choice == "Schedule" && 
         <div className='w-full'>
          <TruckSchedule refresh={refresh.schedule}/>
         </div>}

         
       
       </div>
    </div>
  )
}

export default RouteManangement
