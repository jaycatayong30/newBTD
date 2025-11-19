 
import useModalOpener from "@/hooks/useModalOpener";
import ModalWrapper from "@/components/merger/ModalWrapper";
import { useEffect, useState } from "react";
import { CreateAccountService } from "@/service/barangay-staff/POST";
import { dateFormatter, regex, toast } from "@/helper/general";
 
import supabase from "@/hooks/supabase";
export default function CreateDriverModal() {
  const { openAndCloseModal } = useModalOpener();
  const stored = localStorage.getItem("role");
  const role = stored ? JSON.parse(stored).name : null;
  const [isLoading, setIsLoading] = useState(false);

  const generateCode = () => {
    const characters = "0123456789";
    let code = "";
    for (let i = 0; i < 8; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      code += characters.charAt(randomIndex);
    }
    return code;
  };

  const [data, setData] = useState<any>({
    name: "",
    email: "",
    phone: "",
    address: "",
    emergency_no: "",
    emergency_email: "",
    license_no: "",
    experience: "",
    truck_company: role,
    gender: "",
    birthday: "",
    employee_id: "",
    role: "normal",
    position: "driver",
    isPending: true,
    password: generateCode(),
    card : ""
  });

  useEffect(() => {
  const GET = async () => {
    const { data: driver }: any = await supabase.from("users").select("employee_id");

    if (!driver || driver.length === 0) {
      setData((prevData: any) => ({ ...prevData, employee_id: "DRV-1" }));
      return;
    }

    const sorted = [...driver].sort(
      (a: any, b: any) =>
        parseInt(b.employee_id.split("-")[1]) -
        parseInt(a.employee_id.split("-")[1])
    );

    const lastId = sorted[0].employee_id;
    const lastNumber = parseInt(lastId.split("-")[1]) || 0;
    const newId = lastNumber + 1;

    setData((prevData: any) => ({ ...prevData, employee_id: `DRV-${newId}` }));
  };

  GET();

  return () => {
    console.log("Cleaning up driver");
  };
}, []);


  const handleCreate = async () => {

    
        if (!data.name || !data.email || !data.phone || !data.address
           || !data.experience || !data.gender || !data.license_no 
           || !data.emergency_no || !data.emergency_email || !data.birthday || !data.card ) {
          toast("Please fill out all the required fields.");
          return;
        }
    
        if (!regex.test(data.email) ) {
          toast("Invalid email format.");
          return; 
        }
    
        if (!regex.test(data.emergency_email) ) {
          toast("Invalid emergency email format.");
          return; 
        }
    
        if(data.phone.length != 11 ) {
          toast("phone number must be 11 digits.");
          return; 
        }
    
        if (data.emergency_no.length != 11 ) {
          toast("emergency number must be 11 digits.");
          return; 
        }
    
       if(data.password.length < 8) {
          toast("Password must be at least 8 characters long.");
          return; 
        }

    setData((prevData: any) => ({
      ...prevData,
      password: generateCode(),
    }));

    
    setIsLoading(true);
    const response = await CreateAccountService(data);
    toast(response.status);
    setIsLoading(false);
 
    
     if(response.status.includes("successfully")){
        openAndCloseModal("");
    }
  };

   const handleUploadImage = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setData((prev: any) => ({ ...prev, card: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  
  return (
    <ModalWrapper>
      <div className="w-fit h-fit scale bg-white rounded-md p-5 shadow-md">
        <h1 className="text-lg">Create Truck Driver</h1>
        <p className="text-sm text-llgray">Create truck driver info only</p>
        {data.card && (
            <div>
          <h1 className="text-xs text-gray mt-2">Identification Card</h1>
          <img src={data.card} className="h-[13rem] mt-2 object-cover w-full rounded-md" alt="" />
        </div>
        )}
         <div className="mt-3">
          <h1 className="text-xs text-gray mb-2">Upload Identification Card</h1>
          <input
            type="file"
            accept="image/*"
            onChange={handleUploadImage}
            className="text-xs w-full border border-dgray/30 p-[7px] rounded-sm cursor-pointer"
          />
        </div>
        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Driver Name</h1>
              <input
                type="text"
                value={data.name}
                onChange={(e) => setData((prev : any)=> ({ ...prev, name: e.target.value }))}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Email Address</h1>
              <input
                type="email"
                value={data.email}
                onChange={(e) => setData((prev : any)=> ({ ...prev, email: e.target.value }))}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Contact Number</h1>
              <input
                type="number"
                value={data.phone}
                onChange={(e) => setData((prev : any)=> ({ ...prev, phone: e.target.value }))}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">License Number</h1>
              <input
                type="text"
                value={data.license_no}
                onChange={(e) =>
                  setData((prev : any)=> ({ ...prev, license_no: e.target.value }))
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
            <div className="w-1/2">
              <h1 className="text-xs">Driver Experience</h1>
              <input
                type="number"
                value={data.experience}
                onChange={(e) =>
                  setData((prev : any)=> ({ ...prev, experience: e.target.value }))
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Address</h1>
              <input
                type="text"
                value={data.address}
                onChange={(e) => setData((prev : any)=> ({ ...prev, address: e.target.value }))}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 w-full">
            <div className="w-1/2">
              <h1 className="text-xs">Gender</h1>
              <select
                value={data.gender}
                onChange={(e) => setData((prev : any)=> ({ ...prev, gender: e.target.value }))}
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border
               outline-none rounded-sm"
              >
                <option value="" disabled selected>
                  Select Gender
                </option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Birthdate</h1>
              <input
                type={data.birthday ? "text" : "date"}
                value={data.birthday}
                onChange={(e) =>
                  setData((prev : any)=> ({ ...prev, birthday: dateFormatter(e.target.value) }))
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Contact</h1>
              <input
                type="number"
                value={data.emergency_no}
                onChange={(e) =>
                  setData((prev : any)=> ({ ...prev, emergency_no: e.target.value }))
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>

            <div className="w-1/2">
              <h1 className="text-xs">Emergency Email</h1>
              <input
                type="email"
                value={data.emergency_email}
                onChange={(e) =>
                  setData((prev : any)=> ({ ...prev, emergency_email: e.target.value }))
                }
                className="text-xs p-[7px] w-full mt-2 border-dgray/30 border outline-none rounded-sm"
              />
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-3 text-xs">
          <button
            onClick={() => openAndCloseModal("view_truck_driver")}
            className="bg-dgray text-white px-3 py-1.5 rounded-sm "
          >
            Back
          </button>
          <button
            onClick={() => handleCreate()}
            className="bg-blue text-white px-3 py-1.5 rounded-sm "
          >
            Create
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
}
