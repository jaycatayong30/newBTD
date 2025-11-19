"use client"
import React, { useEffect, useState } from 'react'
import Navbar from '../../molecule/Navbar'
import BreadCrumbs from '@/components/atoms/BreadCrumbs'
 
import Button from '../../atoms/Button'
import Inputs from '@/components/atoms/Inputs'
 
import RouteList from '@/components/molecule/dispatcher/RouteList'
import DispatcherAdmin from '@/components/molecule/dispatcher/DispatcherAdmin'
import RouteScheduleAdmin from '@/components/molecule/dispatcher/RouteScheduleAdmin'
import CreateRouteModal from '@/components/atoms/modals/route-management/CreateRouteModal'
import ViewAssignRouteModal from '@/components/atoms/modals/dispatcher-admin/ViewAssignRouteModal'
import EditAssignRouteModal from '@/components/atoms/modals/dispatcher-admin/EditAssignRouteModal'
import useModalOpener from '@/hooks/useModalOpener'
import UnfinshedTask from '@/components/molecule/dispatcher/UnfinishedTask'
const AssignDriverToRoute = () => {
  const [choice, setChoice] = useState("Routes")
  const selection = ["Routes","Schedule"]
  const {openAndCloseModal, modalAtrributes} =useModalOpener()

  const [search, setSearch] = useState("");
  const [refresh, setRefresh] = useState(
    {
      routes : false,
      schedule : false,
      performance : false
    }
  );

  useEffect(() => {
    if(refresh.routes){
      setRefresh({...refresh, routes : !refresh.routes});
    }
   
  }, [choice])
 
  
  return (
    <div className='h-full w-full select-none'>

      
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_assign_route" && <ViewAssignRouteModal/>}
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "edit_assign_route" && <EditAssignRouteModal/>}
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "create_route_for_unfinished" && <CreateRouteModal/>}

      
      <Navbar title="Route Management" description="Manage collection routes and truck driver schedules" >
         <>
           <Inputs setValue={setSearch}/>
           <Button title="Refresh" icon="material-symbols:refresh"
             createTrigger={() => setRefresh({...refresh, routes : !refresh.routes})} />
             
          </>
      </Navbar>
       <div  className='p-7 w-full'>
         <BreadCrumbs   choice={choice} setChoice={setChoice} selection={selection}/>
         
         {choice == "Routes" && 
         <div className='w-full'>
          <DispatcherAdmin/>
          <RouteList refresh={refresh.routes} search={search}/>
          <UnfinshedTask refresh={refresh.routes}/>
         </div>}

         {choice == "Schedule" && 
         <div className='w-full'>
          <RouteScheduleAdmin refresh={refresh.schedule} />
         </div>}

         
       
       </div>
    </div>
  )
}

export default AssignDriverToRoute
