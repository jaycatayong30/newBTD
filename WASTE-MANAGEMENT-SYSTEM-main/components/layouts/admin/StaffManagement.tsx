"use client";
import React, { useEffect, useState } from "react";
import Navbar from "../../molecule/Navbar";
import BreadCrumbs from "@/components/atoms/BreadCrumbs";
import Staff from "@/components/molecule/staff-management/Staff";
import BarangayStaff from "@/components/molecule/staff-management/BarangayStaff";
import Drivers from "@/components/molecule/staff-management/Drivers";
import TruckDrivers from "@/components/molecule/staff-management/TruckDrivers";
import Button from "../../atoms/Button";
import Inputs from "@/components/atoms/Inputs";
import Dispatcher from "@/components/molecule/dispatcher/Dispatcher";
import TruckCompany from "@/components/molecule/truck-company/TruckCompany";
import TruckCompanyList from "@/components/molecule/truck-company/TruckCompanyList";
import DispatcherList from "@/components/molecule/dispatcher/DispatcherList";
import useModalOpener from "@/hooks/useModalOpener";
import ViewBrgStaffModal from "@/components/atoms/modals/staff-management/ViewBrgStaffModal";
import EditBrgStaffModal from "@/components/atoms/modals/staff-management/EditBrgStaffModal";
import CreateBrgStaffModal from "@/components/atoms/modals/staff-management/CreateBrgStaffModal";
import Inspector from "@/components/molecule/inspector/Inspector";
import InspectorList from "@/components/molecule/inspector/InspectorList";
import ViewTruckDriverModal from "@/components/atoms/modals/truck-driver/ViewTruckDriverModal";
 
import ViewDispatcherModal from "@/components/atoms/modals/dispatcher/ViewDispatcherModal";
import EditDispatcherModal from "@/components/atoms/modals/dispatcher/EditDispatcherModal";
import CreateDispatcherModal from "@/components/atoms/modals/dispatcher/CreateDispatcherModal";
import CreateTruckCompModal from "@/components/atoms/modals/truck-company/CreateTruckCompModal";
import ViewTruckCompModal from "@/components/atoms/modals/truck-company/ViewTruckCompModal";
import EditTruckCompModal from "@/components/atoms/modals/truck-company/EditTruckCompModal";
import ViewInspectorModal from "@/components/atoms/modals/inspector/ViewInspectorModal";
import EditInspectorModal from "@/components/atoms/modals/inspector/EditInspectorModal";


const StaffManangement = () => {
  const [choice, setChoice] = useState("Barangay Staff");
  const selection = ["Barangay Staff", "Truck Drivers", "Dispatcher",'Truck Company', 'Inspector'];
  const buttonName = `Add ${choice}`
  const {modalAtrributes , openAndCloseModal} = useModalOpener();
  const [refresher, setRefresher] = useState({
    barangayStaff : false,
    truckDriver : false,
    dispatcher : false,
    truckCompany : false,
    inspector : false
  });

  const [search, setSearch] = useState("");

  const hasCreateBtn = [  "Dispatcher", "Truck Company"];

  const modalKeys = [
                      {key : "create_dispatcher", title : "Dispatcher"}
                      ,{key : "create_truck_company", title : "Truck Company"},
                    ];


              
  const handleRefresh = (choice : string) => {
    if(choice == "Barangay Staff") setRefresher({...refresher, barangayStaff : !refresher.barangayStaff});
    if(choice == "Truck Drivers") setRefresher({...refresher, truckDriver : !refresher.truckDriver});
    if(choice == "Dispatcher") setRefresher({...refresher, dispatcher : !refresher.dispatcher});
    if(choice == "Truck Company") setRefresher({...refresher, truckCompany : !refresher.truckCompany});
    if(choice == "Inspector") setRefresher({...refresher, inspector : !refresher.inspector});
  };
 

  
  return (
    <div className="h-full w-full select-none">
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_staff" && <ViewBrgStaffModal/>}
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "edit_staff" && <EditBrgStaffModal/>}
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "create_staff" && <CreateBrgStaffModal/>}

       {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_truck_driver" && <ViewTruckDriverModal/>}
      

       {modalAtrributes.isOpen && modalAtrributes.whatModal == "create_dispatcher" && <CreateDispatcherModal/>}
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_dispatcher" && <ViewDispatcherModal/>}
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "edit_dispatcher" && <EditDispatcherModal/>}

       {modalAtrributes.isOpen && modalAtrributes.whatModal == "create_truck_company" && <CreateTruckCompModal/>}
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_truck_company" && <ViewTruckCompModal/>}
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "edit_truck_company" && <EditTruckCompModal/>}

       
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_inspector" && <ViewInspectorModal/>}
       {modalAtrributes.isOpen && modalAtrributes.whatModal == "edit_inspector" && <EditInspectorModal/>}
        
     
      <Navbar
        title="Staff Management"
        description="Manage barangay staff and truck drivers">
          <>
           <Inputs setValue={setSearch}/>
           <Button title="Refresh" icon="material-symbols:refresh"
             createTrigger={() => handleRefresh(choice)} />
           {hasCreateBtn.includes(choice) &&  <Button title={buttonName} icon="mdi:add"
              btnStyle='bg-black/80 text-white hover:bg-black/90'
             createTrigger={() => openAndCloseModal(modalKeys.find((item) => item.title == choice)?.key || 'Barangay Staff')} />}
          </>
      </Navbar>

      <div className="p-7 w-full">
        <BreadCrumbs
          choice={choice}
          setChoice={setChoice}
          selection={selection}
        />

        {choice == "Barangay Staff" && (
          <div className="w-full">
            <Staff />
            <BarangayStaff refresh={refresher.barangayStaff} search={search} />
          </div>
        )}

        {choice == "Truck Drivers" && (
          <div className="w-full">
            <Drivers />
            <TruckDrivers refresh={refresher.truckDriver} search={search} />
          </div>
        )}

         {choice == "Dispatcher" && (
          <div className="w-full">
            <Dispatcher />
            <DispatcherList refresh={refresher.dispatcher} search={search} />
          </div>
        )}

         {choice == "Truck Company" && (
          <div className="w-full">
            <TruckCompany />
            <TruckCompanyList refresh={refresher.truckCompany} search={search} />
          </div>
        )}

         {choice == "Inspector" && (
          <div className="w-full">
            <Inspector />
            <InspectorList refresh={refresher.inspector} search={search} />
          </div>
        )}

        
      </div>
    </div>
  );
};

export default StaffManangement;
