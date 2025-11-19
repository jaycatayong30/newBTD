import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { CreateTruckService } from "@/service/barangay-staff/POST";
import { toast } from "@/helper/general";
export default function CreateTruckModal() {
  const { openAndCloseModal } = useModalOpener();
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<any>({
    truck_company: "",
    truck_model: "",
    max_capacity: "",
    status: "Not Assigned",
    plate_no: "",
  });

  useEffect(() => {
    const stored: any = localStorage.getItem("role");
    const parsed = JSON.parse(stored);
    setData((prevData: any) => ({ ...prevData, truck_company: parsed.name }));
  }, [data]);


  const handleCreate = async () => {

    if (!data.truck_model || !data.max_capacity || !data.plate_no) {
      toast("Please fill out all the required fields.");
      return;
    }

    setIsLoading(true);
    const response = await CreateTruckService(data);
    toast(response.status);
    setIsLoading(false);
    
     if(response.status.includes("successfully")){
        openAndCloseModal("");
    }
  };

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Create Truck</h1>
        <p className="text-sm text-llgray">Create new truck</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Truck Model</h1>
              <input
                type="text"
                value={data.truck_model}
                onChange={(e) => setData({ ...data, truck_model: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Maximum Capacity (kg)</h1>
              <input
                type="number"
                value={data.max_capacity}
                onChange={(e) => setData({ ...data, max_capacity: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Plate Number</h1>
              <input
                type="text"
                value={data.plate_no}
                onChange={(e) => setData({ ...data, plate_no: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Back
          </button>
          <button onClick={handleCreate} className="bg-blue text-white px-3 py-1.5 rounded-sm ">
            Create
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
