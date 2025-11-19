import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import supabase from "@/hooks/supabase";
import { useEffect, useState } from "react";
import { toast } from "@/helper/general";
import { handleConfirm } from "@/helper/general";
export default function EditAssignRouteModal() {
  const { openAndCloseModal, data } = useModalOpener();
  const [userData, setUserData] = useState<any>([]);
  const [truckData, setTruckData] = useState<any>([]);
  const [oldData, setOldData] = useState<any>();
  const [selected, setSelected] = useState<any>({});
  const [truckCompany, setTruckCompany] = useState<[]>([]);
  const [selectedTruckCompany, setSelectedTruckCompany] = useState<string>("");

  useEffect(() => {
    setOldData({
      assigned_driver: data.assigned_driver,
      truck_model: data.assigned_truck,
    });

    const GET = async () => {
      // const stored: any = localStorage.getItem("role");
      // const parsed = JSON.parse(stored).truck_company;

      const { data: users }: any = await supabase
        .from("users")
        .select("*")
        .eq("position", "driver");

      setUserData(users);

      const { data: trucks }: any = await supabase.from("trucks").select("*");

      setTruckData(trucks);


      const { data: companies }: any = await supabase
        .from("users")
        .select("name")
        .eq("position", 'truck-company');

      setTruckCompany(companies);
    };

    GET();
  }, []);

  const handleEdit = async () => {
    const res = handleConfirm();

    if (!res) {
      return console.log("request canceled");
    }

    if (selected.assigned_driver == "Set as Not Assigned") {
      await supabase
        .from("users")
        .update({
          assigned_truck: null,
        })
        .eq("name", data.assigned_driver);

      await supabase
        .from("trucks")
        .update({
          assigned_driver: null,
          status: "Not Assigned",

          assigned_route: null,

          employee_id: null,
          license_no: null,
          experience: null,
          driver_email: null,
          driver_contact: null,
        })
        .eq("assigned_driver", data.assigned_driver);

      await supabase
        .from("routes")
        .update({
          assigned_driver: null,
          status: "Not Assigned",
        })
        .eq("id", data.id);

      toast("Driver has been unassigned.");
      return;
    }

    if (selected.truck_model == "Set as Not Assigned") {
      await supabase
        .from("users")
        .update({
          assigned_truck: null,
        })
        .eq("name", data.assigned_driver);

      await supabase
        .from("trucks")
        .update({
          assigned_route: null,
          status: "Not Assigned",
        })
        .eq("assigned_driver", data.assigned_driver);

      await supabase
        .from("routes")
        .update({
          assigned_truck: null,
          status: "Not Assigned",
        })
        .eq("id", data.id);

      toast("Truck has been unassigned.");
      return;
    }

    const findTruck = truckData.find(
      (item: any) => item.truck_model == selected.truck_model
    );

    const findDriver = userData.find(
      (item: any) => item.name == selected.assigned_driver
    );

    if (oldData?.oldDriver != findDriver?.name) {
      await supabase
        .from("users")
        .update({
          assigned_route: null,
          assigned_truck: null,
        })
        .eq("name", oldData?.oldDriver);
    }

    if (oldData?.oldTruck != findTruck?.truck_model) {
      await supabase
        .from("trucks")
        .update({
          assigned_route: null,
          assigned_driver: null,
          status: "Not Assigned",
        })
        .eq("truck_model", oldData?.oldTruck);
    }

    const { error }: any = await supabase
      .from("trucks")
      .update({
        assigned_route: data.assigned_route || null,
        assigned_driver: findDriver.name || null,
        employee_id: findDriver.employee_id || null,
        license_no: findDriver.license_no || null,
        experience: findDriver.experience || null,
        driver_email: findDriver.email || null,
        driver_contact: findDriver.phone || null,
        status: "Assigned",
      })
      .eq("truck_model", findTruck?.truck_model);

    console.log(error, "error");

    const { error: error1 }: any = await supabase
      .from("users")
      .update({
        assigned_route: data.assigned_route || null,
        assigned_truck: findTruck?.truck_model || null,
      })
      .eq("name", findDriver.name);

    console.log(error1, "error 1");

    const { error: error2 }: any = await supabase
      .from("routes")
      .update({
        assigned_driver: selected?.assigned_driver || oldData?.assigned_driver,
        assigned_truck: selected?.truck_model || oldData?.truck_model,
        status: "Assigned",
      })
      .eq("id", data.id);

    console.log(error2, "error 2");

    toast("Route has been successfully assigned to driver");

    if (!error) {
      openAndCloseModal("");
    }
  };

  console.log(data);
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Edit Assigned Route</h1>
        <p className="text-sm text-llgray">View assigned route</p>

        <div className="mt-4">
          <h1 className="text-xs">Truck Company</h1>
          <select
            onChange={(e) =>
              setSelectedTruckCompany(e.target.value)
            }
            className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
          >
            <option defaultValue="" selected disabled>
              Select Truck Company
            </option>
            
            {truckCompany?.map((item: any) => (
              <option key={item.name} value={item.name}>
                {item.name} 
              </option>
            ))}
          </select>

          {selectedTruckCompany && (
             <div className="flex items-center mt-4 gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">
                Truck Model <br />
                <span className="text-llgray text-[10px]">
                  {data.assigned_truck || "Not Assigned"}
                </span>
              </h1>
              <select
                onChange={(e) =>
                  setSelected({ ...selected, truck_model: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              >
                <option defaultValue="" selected disabled>
                  Select Truck
                </option>
                <option value={"Set as Not Assigned"}>
                  Set as Not Assigned
                </option>
                {truckData?.filter((item : any)=> ( item.truck_company == selectedTruckCompany)).map((item: any) => (
                  <option key={item.truck_model} value={item.truck_model}>
                    {item.truck_model} - {item.status}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">
                Truck Driver <br />
                <span className="text-llgray text-[10px]">
                  {data.assigned_driver || "Not Assigned"}
                </span>
              </h1>
              <select
                onChange={(e) =>
                  setSelected({ ...selected, assigned_driver: e.target.value })
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              >
                <option defaultValue="" selected disabled>
                  Select Driver
                </option>
                <option value={"Set as Not Assigned"}>
                  Set as Not Assigned
                </option>

                {userData
                  ?.filter((item: any) => !item.isPending && item.status != "Suspended" && item.truck_company == selectedTruckCompany)
                  .map((item: any) => ( 
                    <option key={item.name} value={item.name}>
                      {item.name} - {item.status}
                    </option>
                  ))}
              </select>
            </div>
          </div>
          )}
        </div>

        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("add_staff")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm"
          >
            Back
          </button>

          <button
            onClick={handleEdit}
            className="bg-blue text-white px-3 py-1.5 rounded-sm"
          >
            Save
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
