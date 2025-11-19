import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import supabase from "@/hooks/supabase";
import { handleConfirm, toast } from "@/helper/general";

export default function WarningTruckModal() {
  const { openAndCloseModal, data } = useModalOpener();
  const [drivers, setDrivers] = useState<any>([]);
  const performance = ["Late", "Reckless Driving", "Unprofessional", "Others"];

  const [dataPerformance, setDataPerformance] = useState({
    driver: "",
    violation: "",
    note: "",
    truck: "",
    plate_no: "",
    truck_company: "",
  });

  useEffect(() => {
    if (!data) return;
    setDataPerformance((prev) => ({
      ...prev,
      truck: data?.truck_model ,
      plate_no: data?.plate_no ,
      truck_company: data?.truck_company ,
    }));
  }, [data]);

  useEffect(() => {
    const getDrivers = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("position", "driver");

      if (error) {
        console.log(error);
      }
      if (data) {
        setDrivers(data);
      }
    };
    getDrivers();
  }, []);

  console.log(dataPerformance)

  const handleSumbit = async () => {

    
         const isConfirmed = handleConfirm();
        
           
        
            if (!isConfirmed) {
              return console.log("request canceled")
            }
        

    if (
      dataPerformance.driver === "" ||
      dataPerformance.note === "" ||
      dataPerformance.violation === "" ||
      dataPerformance.plate_no === "" ||
      dataPerformance.truck === "" ||
      dataPerformance.truck_company === ""
    ) {
      return toast("Please fill out all the required fields.");
    }

    const { error } = await supabase.from("performance").insert(dataPerformance);

    if (error) {
      return toast(error.details);
    } else {
      toast("Performance sent successfully");
      openAndCloseModal("");
    }

    await supabase.from("notification").insert({
      status: "Warning",
      isUnread: true,
      type: "Performance Warning",
      title: "Performance Warning",
      description: `Truck Driver ${dataPerformance.driver} has a note of
        ${dataPerformance.violation}
       in ${dataPerformance.note}, truck used ${dataPerformance.truck} 
       with plate number ${dataPerformance.plate_no}.`,
      reporter: "Admin Head",
    });
  };

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Send Driver Performance</h1>
        <p className="text-sm text-llgray">
          Notify truck company for driver performance
        </p>

        <div className="mt-4">
          {/* Driver select */}
          <div className="w-full">
            <h1 className="text-xs">Truck Driver</h1>
            <select
              value={dataPerformance.driver}
              onChange={(e) =>
                setDataPerformance({
                  ...dataPerformance,
                  driver: e.target.value,
                })
              }
              className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
            >
              <option value="" disabled>
                Select Driver
              </option>
              {drivers.map((driver: any, index: any) => (
                <option key={index} value={driver.name}>
                  {driver.name}
                </option>
              ))}
            </select>
          </div>

          {/* Violation select */}
          <div className="w-full">
            <h1 className="text-xs mt-4">Violation</h1>
            <select
              value={dataPerformance.violation}
              onChange={(e) =>
                setDataPerformance({
                  ...dataPerformance,
                  violation: e.target.value,
                })
              }
              className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
            >
              <option value="" disabled>
                Select Violation
              </option>
              {performance.map((violation: any, index: any) => (
                <option key={index} value={violation}>
                  {violation}
                </option>
              ))}
            </select>
          </div>

          {/* Note textarea */}
          <div className="mt-4">
            <h1 className="text-xs">Note</h1>
            <textarea
              value={dataPerformance.note}
              onChange={(e) =>
                setDataPerformance({
                  ...dataPerformance,
                  note: e.target.value,
                })
              }
              className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
            ></textarea>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("view_truck")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSumbit}
            className="bg-blue text-white px-3 py-1.5 rounded-sm"
          >
            Send
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
