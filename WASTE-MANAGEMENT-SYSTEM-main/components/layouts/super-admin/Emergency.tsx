import React, { useEffect, useState } from "react";
import Navbar from "@/components/molecule/Navbar";
import EmergencyWrapper from "@/components/molecule/emergency/EmergencyWrapper";
import BreadCrumbs from "@/components/atoms/BreadCrumbs";
import EmergencyHistory from "@/components/molecule/emergency/EmergencyHistory";
import EmergencyAnalytics from "@/components/molecule/emergency/Analytics";
import EmergencyCard from "@/components/molecule/emergency/ActiveEmergencyCard";
import Inputs from "@/components/atoms/Inputs";
import EmergencyModal from "@/components/atoms/modals/emergency/EmergencyModal";
import useModalOpener from "@/hooks/useModalOpener";
import supabase from "@/hooks/supabase";
import Button from "@/components/atoms/Button";
import { exportToCSV } from "@/helper/general";
const Emergency = () => {
  const [choice, setChoice] = useState("Active Emergencies");
  const { modalAtrributes } = useModalOpener();
  const [search, setSearch] = useState("");
  const [refresh, setRefresh] = useState(false);
  const [data, setData] = useState<any>([]);
  useEffect(() => {
    const getData = async () => {
      const { data, error } = await supabase
        .from("emergency")
        .select(
          "id,created_at,truck,driver,description,status,contact,truck_company,coord,incident,isResolved"
        )
        .order("created_at", { ascending: false });

      if (error) {
        console.log(error);
      }
      if (data) {
        setData(data);
      }
    };
    getData();
  }, [refresh]);

  const selection = ["Active Emergencies", "Emergency History", "Analytics"];
  return (
    <div className="w-full h-screen overflow-auto select-none">
      {modalAtrributes.isOpen && modalAtrributes.whatModal == "emergency" && (
        <EmergencyModal />
      )}
      <Navbar
        title="Emergency Management"
        description="Data insights and correlations for waste management optimization"
      >
        <Inputs setValue={setSearch} />
        <Button
          title="Refresh"
          icon="material-symbols:refresh"
          createTrigger={() => setRefresh(!refresh)}
        />
      </Navbar>

      <div className="p-7 ">
        <EmergencyWrapper data={data} />

        <div className="mt-5 flex items-center justify-between">
          <BreadCrumbs
            choice={choice}
            setChoice={setChoice}
            selection={selection}
          />
          <button 
          onClick={() => exportToCSV(data, "emergency-records")}
          className="bg-blue text-white py-1 text-xs px-4 rounded-sm">
            Export
          </button>
        </div>

        {choice == "Active Emergencies" && (
          <div className="w-full h-[600px]  overflow-auto">
            {data
              ?.filter(
                (item: any) =>
                  !item.isResolved &&
                  (search == "" ||
                    item.incident.toLowerCase().includes(search.toLowerCase()))
              )
              .map((item: any, index: number) => (
                <EmergencyCard key={index} item={item} />
              ))}
          </div>
        )}
        {choice == "Emergency History" && (
          <div className="w-full">
            <EmergencyHistory data={data} />
          </div>
        )}
        {choice == "Analytics" && (
          <div className="w-full h-full">
            <EmergencyAnalytics data={data} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Emergency;
