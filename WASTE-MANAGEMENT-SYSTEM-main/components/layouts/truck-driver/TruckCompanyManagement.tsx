"use client";
import React, { useState } from "react";
import Navbar from "../../molecule/Navbar";
import Button from "../../atoms/Button";
import Inputs from "@/components/atoms/Inputs";
 
import TruckCompanyAdmin from "@/components/molecule/truck-company/TruckCompanyAdmin";
import TruckTableAdmin from "@/components/molecule/truck-company/TruckTableAdmin";
import CreateTruckModal from "@/components/atoms/modals/truck-management-admin/CreateTruckModal";
import ViewTruckModal from "@/components/atoms/modals/truck-management-admin/ViewTruckModal";
 
import useModalOpener from "@/hooks/useModalOpener";
import EditTruckModal from "@/components/atoms/modals/truck-management-admin/EditTruckModal";
const TruckCompanyManangement = () => {
  const [choice, setChoice] = useState("Truck Company");
  const selection = ["Truck Company"];
  const { openAndCloseModal, modalAtrributes } = useModalOpener();
  const buttonName =  "Add Truck"
  const [search, setSearch] = useState("");
  const [refresher, setRefresher] = useState({
    truckCompany: false,
  });

  const handleRefresh = (choice: string) => {
    if (choice == "Truck Company")
      setRefresher({ ...refresher, truckCompany: !refresher.truckCompany });
  };


  return (
    <div className="h-full w-full select-none">
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "create_truck_company" && (
          <CreateTruckModal />
        )}
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "view_truck_company" && (
          <ViewTruckModal />
        )}
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "edit_truck_company" && (
          <EditTruckModal />
        )}
      
      <Navbar
        title="Truck Management"
        description="Manage truck information assignments"
      >
        <>
          <Inputs setValue={setSearch} />
          <Button
            title="Refresh"
            icon="material-symbols:refresh"
            createTrigger={() => handleRefresh(choice)}
          />
          <Button
            title={buttonName}
            icon="mdi:add"
            btnStyle="bg-black/80 text-white hover:bg-black/90"
            createTrigger={() => openAndCloseModal("create_truck_company")}
          />
        </>
      </Navbar>

      <div className="p-7 w-full">
        {choice == "Truck Company" && (
          <div className="w-full">
            <TruckCompanyAdmin />
            <TruckTableAdmin refresh={refresher.truckCompany} search={search} />
          </div>
        )}
      </div>
    </div>
  );
};

export default TruckCompanyManangement;
