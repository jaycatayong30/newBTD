"use client";
import React, { useState } from "react";
import Navbar from "../../molecule/Navbar";
 
import Button from "../../atoms/Button";
import Inputs from "@/components/atoms/Inputs";
 
 
import TruckCompanyDriverAdmin from "@/components/molecule/truck-company/TruckCompanyDriverAdmin";
import TruckDriverCompanyList from "@/components/molecule/truck-company/TruckDriverCompanyList";
import CreateDriverModal from "@/components/atoms/modals/driver-management-admin/CreateDriverModal.tsx";
import ViewDriverModal from "@/components/atoms/modals/driver-management-admin/ViewDriverModal";
import EditDriverModal from "@/components/atoms/modals/driver-management-admin/EditDriverModal";
import useModalOpener from "@/hooks/useModalOpener";

const DriverCompanyManagement = () => {
  const [choice, setChoice] = useState("Driver");
  const { openAndCloseModal, modalAtrributes } = useModalOpener();
  const selection = ["Driver"];
  const buttonName =   "Add Driver";
  const [refresher, setRefresher] = useState({
    truckCompany: false,
  });
  const [search, setSearch] = useState("");

  const handleRefresh = (choice: string) => {
    if (choice == "Driver")
      setRefresher({ ...refresher, truckCompany: !refresher.truckCompany });
  };

  return (
    <div className="h-full w-full select-none">
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "create_driver_admin" && (
          <CreateDriverModal />
        )}
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "view_driver_admin" && <ViewDriverModal />}
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "edit_driver_admin" && <EditDriverModal />}
     
      <Navbar
        title="Company Driver Management"
        description="Manage truck driver information assignments"
      >
        <>
          <Inputs setValue={setSearch}/>
          <Button
            title="Refresh"
            icon="material-symbols:refresh"
            createTrigger={() => handleRefresh(choice)}
          />
          <Button
            title={buttonName}
            icon="mdi:add"
            btnStyle="bg-black/80 text-white hover:bg-black/90"
            createTrigger={() => openAndCloseModal("create_driver_admin")}
          />
        </>
      </Navbar>

      <div className="p-7 w-full">
        {choice == "Driver" && (
          <div className="w-full">
            <TruckCompanyDriverAdmin/>
            <TruckDriverCompanyList refresh={refresher.truckCompany} search={search} />
          </div>
        )}
      </div>
    </div>
  );
};

export default DriverCompanyManagement;
