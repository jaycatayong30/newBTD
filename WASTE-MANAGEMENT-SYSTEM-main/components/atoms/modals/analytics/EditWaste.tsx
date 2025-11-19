 
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { handleConfirm, toast } from "@/helper/general";
import supabase from "@/hooks/supabase";
export default function EditWaste() {
  const { openAndCloseModal } = useModalOpener();

  const [waste, setWaste] = useState<any>({
    organic: "",
    recyclable: "",
    residual: "",
    hazardous: "",
    electronic: "",
    non_recyclable: "",
  });

    useEffect(() => {
         const GET = async () => {
           const { data, error } = await supabase
             .from("waste_composition")
             .select("waste, created_at")
             .order("created_at", { ascending: false })  
             .limit(1)  
             .single();  
       
           if (error) {
             console.error("Error fetching latest waste data:", error);
             return;
           }
       
           if (data && data.waste) {
             setWaste(data.waste);
           }
         };
       
         GET();
       }, []);

  const handleSubmit = async () => {
    const {
      organic,
      recyclable,
      residual,
      hazardous,
      electronic,
      non_recyclable,
    } = waste;

    
    if (
      !organic ||
      !recyclable ||
      !residual ||
      !hazardous ||
      !electronic ||
      !non_recyclable
    ) {
      toast("Please fill out all the required fields.");
      return;
    }

     const isConfirmed = handleConfirm();
        
            if (!isConfirmed) {
              return console.log("request canceled");
            }

    const {  error } = await supabase
      .from("waste_composition")
      .insert({ waste })
      

    if (error) {
      toast("Failed to update waste composition.");
      return;
    }

    toast("Waste composition updated successfully.");
   
     if(!error){
        openAndCloseModal("");
    }
  };

  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Update Waste Composition</h1>
        <p className="text-sm text-llgray">Edit waste composition in kg</p>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Organic</h1>
              <input
                type="number"
                onChange={(e) =>
                  setWaste({ ...waste, organic: e.target.value })
                }
                value={waste?.organic}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Recyclable</h1>
              <input
                type="number"
                onChange={(e) =>
                  setWaste({ ...waste, recyclable: e.target.value })
                }
                value={waste?.recyclable}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Residual</h1>
              <input
                type="number"
                onChange={(e) =>
                  setWaste({ ...waste, residual: e.target.value })
                }
                value={waste?.residual}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>

          <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Hazardous</h1>
              <input
                type="number"
                onChange={(e) =>
                  setWaste({ ...waste, hazardous: e.target.value })
                }
                value={waste?.hazardous}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Electronic</h1>
              <div className="w-full relative">
                <input
                  type="number"
                  value={waste?.electronic}
                  onChange={(e) =>
                    setWaste({ ...waste, electronic: e.target.value })
                  }
                  className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
                />
              </div>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Non Recylclable</h1>
              <input
                type="number"
                onChange={(e) =>
                  setWaste({ ...waste, non_recyclable: e.target.value })
                }
                value={waste?.non_recyclable}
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

          <button
            onClick={() => handleSubmit()}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Update
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
