import { Icon } from "@iconify/react";
import useModalOpener from "@/hooks/useModalOpener";
import supabase from "@/hooks/supabase";
import { handleConfirm, toast } from "@/helper/general";
 
const EmergencyCard = ({ item }: any) => {
  const { openAndCloseModal  } = useModalOpener();
  const newDeterminer = (date: any) => {
    const dates = new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const today = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    if (dates == today) {
      return "New";
    } else {
      return "Old";
    }
  };

  const handleUpdate= async () => {

     const isConfirmed = handleConfirm();
        
            if (!isConfirmed) {
              return console.log("request canceled");
            }

    const { error} = await supabase.from('emergency').update({
      isResolved : true
    }).eq('id', item.id)

    if(error){
      console.log(error)
    }
   toast('Emergency set as resolved')
  };

  const dateFormatter = (date: any) => {
    const options: any = { year: "numeric", month: "long", day: "numeric" };
    return new Date(date).toLocaleDateString("en-US", options);
  };

  const handleCreateNotification = async () => {

     const isConfirmed = handleConfirm();
    
        if (!isConfirmed) {
          return console.log("request canceled");
        }

    const { error } = await supabase
      .from("notification")
      .insert({ status: "Emergency",
         isUnread: true,
         type : "Emergency",
         title : item.incident,
         description :` ${item.description} emergency located at ${item.coord.latitude}, ${item.coord.longitude}`,
         reporter : item.driver,
         
        });
    if (error) {
      toast(error.message);
    }
  };

  return (
    <div className="bg-white rounded-sm w-full mt-3  border-dgray/20 border p-7  shadow-sm   text-dgray">
      <div className="flex items-center justify-between ">
        <div className="flex items-center space-x-2">
          <h2 className="font-medium text-lg text-black">{item.incident}</h2>
          <span className="px-2 text-xs font-medium text-white bg-red  rounded-full select-none">
            {newDeterminer(item.created_at)}
          </span>
        </div>
      </div>
      <div className="text-xs text-dgray/80 mb-2">
        {" "}
        {dateFormatter(item.created_at)}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 md:gap-y-0 md:gap-x-6 mb-4 text-sm text-gray/80">
        <div>
          <div className="text-dgray/70 font-medium mb-1">
            Driver Information
          </div>
          <div className="flex items-center space-x-3">
            <div>
              <div className="font-medium text-gray-900">{item.driver}</div>
              <div className="text-xs text-dgray/70 leading-tight">
                {item.truck} &bull; {item.contact}
              </div>
              <div className="text-xs text-dgray/70 leading-tight">
                Truck Company : {item.truck_company}
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="text-dgray/70 font-medium mb-1 flex items-center space-x-1">
            <Icon
              icon="mdi:map-marker-outline"
              className="w-5 h-5 text-dgray/80"
            />
            <span>Location</span>
          </div>
          
          <div className="text-xs text-dgray/80">{item.coord.latitude} - {item.coord.longitude}</div>
        </div>
        <div>
          <div className="text-dgray/70 font-medium mb-1">Description</div>
          <div className="text-dgray">
           {item.description}
          </div>
        </div>
      </div>
      <div className="border-t border-dgray/20 pt-3 flex flex-wrap items-center justify-start gap-3">
        <button
          type="button"
          onClick={() => handleCreateNotification()}
          className="bg-blue cursor-pointer text-white text-xs   rounded-sm px-4 py-2 whitespace-nowrap  transition"
        >
         Notify Truck Company
        </button>

        <button
          type="button"
          onClick={() => handleUpdate()}
          className="bg-green cursor-pointer text-white text-xs   rounded-sm px-4 py-2 whitespace-nowrap  transition"
        >
          Mark as Resolved
        </button>

        
        <button
         onClick={()=>openAndCloseModal("emergency", `${item.id}&emergency`)}
          type="button"
          className="bg-trastparent border border-dgray
           cursor-pointer text-white text-xs   rounded-sm px-2 py-1.5 whitespace-nowrap  transition"
        >
         <Icon icon="mdi:eye" className="text-dgray text-lg"/>
        </button>
      </div>
    </div>
  );
};

export default EmergencyCard;
