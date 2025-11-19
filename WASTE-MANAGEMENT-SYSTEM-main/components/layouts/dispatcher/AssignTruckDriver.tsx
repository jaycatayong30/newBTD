"use client";
import React, {  useState } from "react";
import Navbar from "../../molecule/Navbar";
import Drivers from "@/components/molecule/staff-management/Drivers";
import TruckDrivers from "@/components/molecule/staff-management/TruckDrivers";
import Button from "../../atoms/Button";
import Inputs from "@/components/atoms/Inputs";
 
import useModalOpener from "@/hooks/useModalOpener";
import EditTruckDriverModal from "@/components/atoms/modals/manage-truck-driver/EditTruckDriverModal";
import ViewTruckDriverModal from "@/components/atoms/modals/manage-truck-driver/ViewTruckDriverModal";
const AssignTruckDriver = () => {
  const [choice, setChoice] = useState("Drivers");

  const buttonName = choice == "Barangay Staff" ? "Add Staff" : "Create Driver";

  const { openAndCloseModal, modalAtrributes } = useModalOpener();
  const [refresher, setRefresher] = useState({
    barangayStaff: false,
    truckDriver: false,
    dispatcher: false,
    truckCompany: false,
  });
  const [search, setSearch] = useState("");

  const handleRefresh = (choice: string) => {
    if (choice == "Drivers")
      setRefresher({ ...refresher, truckDriver: !refresher.truckDriver });
  };

  return (
    <div className="h-full w-full select-none">
      
     
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "view_truck_driver" && <ViewTruckDriverModal/>}
      
      <Navbar
        title="Dispatcher Management"
        description="Manage barangay staff and truck drivers"
      >
        <>
          <Inputs setValue={setSearch}/>
          <Button
            title="Refresh"
            icon="material-symbols:refresh"
            createTrigger={() => handleRefresh(choice)}
          />
         
        </>
      </Navbar>

      <div className="p-7 w-full">
        
        

        {choice == "Drivers" && (
          <div className="w-full">
            <Drivers />
            <TruckDrivers refresh={refresher.truckDriver} search={search} />
          </div>
        )}

       
      </div>
    </div>
  );
};

export default AssignTruckDriver;
