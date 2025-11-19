
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { EditTruckService } from "@/service/route-service/PUT";
import { handleConfirm, toast } from "@/helper/general";
export default function EditTruckModal() {
  const { openAndCloseModal, data } = useModalOpener();

  const [formData, setData] = useState<any>({
    truck_model: "",
    plate_no: "",
    max_capacity: "",
    status: "",
  });
 

  const truckStatus = [
    "Not Assigned",
    "Unavailable",
    "Assigned",
    "Maintenance",
    "Out of Service",
  ];

  useEffect(() => {
    setData(data);
  }, [data]);

  const [isLoading, setIsLoading] = useState(false);

  const handleEdit = async () => {

    
         const isConfirmed = handleConfirm();
        
           
        
            if (!isConfirmed) {
              return console.log("request canceled")
            }
        

    if (
      !formData.truck_model ||
      !formData.plate_no ||
      !formData.max_capacity ||
      !formData.status
    ) {
      toast("Please fill out all the required fields.");
      return;
    }


    setIsLoading(true);
    const res = await EditTruckService(data.id, formData);
    setIsLoading(false);
    toast(res.status);
    
    
     if(res.status.includes("successfully")){
      openAndCloseModal("");
    }
  };

 

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Edit Truck</h1>
        <p className="text-sm text-llgray">View new truck</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">
                Truck Name{" "}
                <span className="text-dgray text-[10px]">
                  {formData?.truck_model}
                </span>
              </h1>
              <input
                type="text"
                value={formData?.truck_model} 
                onChange={(e) => setData({ ...formData, truck_model: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Plate Number</h1>
              <input
                type="text"
                value={formData?.plate_no}
                onChange={(e) => setData({ ...formData, plate_no: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Capacity (kg)</h1>
              <input
                type="number"
                value={formData?.max_capacity}
                onChange={(e) => setData({ ...formData, max_capacity: e.target.value })}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Truck Status  <span className="text-dgray text-[10px]">
                  {formData?.status}
                </span></h1>
              <select onChange={(e) => setData({ ...formData, status: e.target.value })} className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm">
                {truckStatus.map((truck: any, index) => (
                  <option value={truck} key={index}>{truck}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("add_staff")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Back
          </button>

          <button
            disabled={isLoading}
            onClick={() => handleEdit()}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Save
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
