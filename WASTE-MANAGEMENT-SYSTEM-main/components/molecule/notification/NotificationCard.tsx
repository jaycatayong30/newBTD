import React from "react";
import { Icon } from "@iconify/react";
import supabase from "@/hooks/supabase";
import { toast } from "@/helper/general";
const NotificationCard = ({ data }: any) => {
  const dateFormatter = (date: any) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const statusColor = (status: string) => {
    const badWarning = ["Critical", "High", "Medium"];
    const goodWarning = ["Completed", "Resolved"];

    if (badWarning.includes(status)) {
      return "text-white bg-red border border-red w-fit h-fit px-2  rounded-full";
    } else if (goodWarning.includes(status)) {
      return "text-white bg-green border border-green w-fit h-fit px-2  rounded-full";
    }
  };

  const handleMarkAsRead = async () => {
    const { error } = await supabase
      .from("notification")
      .update({ isUnread: false })
      .eq("id", data.id);

    if (error) {
      toast(error.message);
    }

    if (!error) {
      toast("Notification marked as read");
    }
  };



  return (
    <div className="flex items-center justify-between p-3 mt-4 bg-white rounded-md border-dgray/20 border">
      <div className="flex items-start justify-center gap-3">
        <Icon
          icon="material-symbols:notifications"
          className=" text-lgray h-8 rounded-md w-8 border p-1.5 bg-gray/10"
        />
        <div className="leading-7">
          <h1 className="text-md font-medium">{data.title}</h1>
          <p className="text-dgray/80 text-xs">{data.description}</p>
          <p className="text-dgray/80 text-xs">
            From: {data.reporter} • Barangay Staff
          </p>
        </div>
      </div>

      <div className="flex flex-col items-end gap-3">
        <h1 className={`text-xs ${statusColor(data.status)}`}>{data.status}</h1>
        <p className="text-xs text-dgray/80">
          {dateFormatter(data.created_at)}
        </p>

        <div className="flex items-center gap-3 text-dgray mt-2 text-xs">
          <button
            className="flex items-center gap-2 cursor-pointer"
            onClick={handleMarkAsRead}
          >
            {" "}
            <Icon icon="mdi:check" className="text-xl " /> Mark as read
          </button>
          {/* <button className="flex items-center gap-2 cursor-pointer"  onClick={handleDelete}>
            {" "}
            <Icon
              icon="mdi:delete"
              className="text-xl "
              
            />
            Delete
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
