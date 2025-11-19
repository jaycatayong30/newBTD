import React, { useEffect, useState } from "react";
import Navbar from "@/components/molecule/Navbar";
import Search from "@/components/atoms/Search";

import Button from "@/components/atoms/Button";

import supabase from "@/hooks/supabase";
import EmployeeList from "@/components/molecule/employee/EmployeeList";
import { exportToCSV } from "@/helper/general";
import useModalOpener from "@/hooks/useModalOpener";
import CreateEmployee from "@/components/atoms/modals/employee/CreateEmployee";
const Employees = () => {
  const { openAndCloseModal, modalAtrributes } = useModalOpener();
  const [refresh, setRefresh] = useState(false);
  const [employees, setEmployees] = useState<any>([]);
  useEffect(() => {
    const GET = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("*")

        .order("created_at", { ascending: false });

      if (error) {
        console.log(error);
      } else {
        setEmployees(data);
      }
    };

    GET();
  }, [refresh]);

  const [filters, setFilters] = useState({
    search: "",
    role: "All Roles",
  });

  const selectionSelect = [
    {
      name: "role",
      values: [
        "All Roles",
        "Inspector",
        "Barangay-Staff",
        "Driver",
        "Truck-Company",
        "Dispatcher",
      ],
    },
  ];

  return (
    <div className="w-full h-full select-none">
      {modalAtrributes.isOpen &&
        modalAtrributes.whatModal == "create_admin" && (
          <CreateEmployee />
        )}
      <Navbar
        title="Employee List"
        description="See all employees in the system"
      >
        <>
          <Button
            title="Refresh"
            icon="material-symbols:refresh"
            createTrigger={() => setRefresh(!refresh)}
          />
          <Button
            title="Export"
            icon="ph:export"
            btnStyle="bg-black/80 text-white hover:bg-black/90"
            createTrigger={() => exportToCSV(employees, "employees-list")}
          />

          <Button
            title="Add Admin"
            icon="mdi:plus"
            btnStyle="bg-black/80 text-white hover:bg-black/90"
            createTrigger={() => openAndCloseModal("create_admin")}
          />
        </>
      </Navbar>

      <div className="p-7 w-full">
        <div className="w-full">
          <Search data={selectionSelect} setFilter={setFilters} />
          <EmployeeList data={employees} filters={filters} />
        </div>
      </div>
    </div>
  );
};

export default Employees;
