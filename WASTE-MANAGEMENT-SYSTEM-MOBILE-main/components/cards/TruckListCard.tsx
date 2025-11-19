import { View, StyleSheet, TouchableOpacity } from "react-native";
import ThemeText from "../ThemeText";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { viewTruck, useSetAtom, submitFeedback } from "@/hooks/atoms";
import supabase from "@/hooks/supabase";
import { useAlert } from "@/utils/general";
export default function TruckListCard({ data, isRefresh }: any) {
  const setViewTruck = useSetAtom(viewTruck);
  const setOpen = useSetAtom(submitFeedback);
  const [wasteStatus, setWasteStatus] = useState("On Route");
  const [isFinished, setIsFinished] = useState("");

  useEffect(() => {
    const GET = async () => {
      const { data: wasteDetails, error }: any = await supabase
        .from("waste")
        .select("status,finished_time")
        .eq("driver", data.assigned_driver)
        .eq("truck", data.truck_model)
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) {
        console.log(error);
      }
      

      setWasteStatus(wasteDetails?.[0]?.status || "On Route");
      setIsFinished(wasteDetails?.[0]?.finished_time || "");
    };

    GET();
  }, [isRefresh]);

 

  const handleOpen = async () => {
    if (!isFinished) {
      return useAlert("Notice", "This truck is currently in progress.");
    }

    setOpen(true);
    setViewTruck(data);
  };

  const handleNavigate = () => {
   router.push("/truck-location")
     setViewTruck(data);
     console.log(data)
   return
  };

  const colorDeterminer = (wasteStatus: string) => {
    if (wasteStatus === "On Route") {
      return "#1c4fd4";
    } else if (wasteStatus === "Completed" || wasteStatus === "Assigned") {
      return "#0f9d57";
    } else if (
      wasteStatus === "Under Review" ||
      wasteStatus === "Maintenance" ||
      wasteStatus === "Unassigned"
    ) {
      return "#ea580c";
    } else if (
      wasteStatus === "Reported" ||
      wasteStatus === "Unavailable" ||
      wasteStatus === "Out of Service"
    ) {
      return "#dc2626";
    } else {
      return "dgray";
    }
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ThemeText type="h7" color="dgray" 
        
        numberOfLines={1}
          ellipsizeMode="tail"
          style={{ width: 200 }}
          fontStyle="medium">
          {data.truck_model} - {data.plate_no}
        </ThemeText>

        <ThemeText
          type="h8"
          color="white"
          fontStyle="medium"
          style={{
            backgroundColor: colorDeterminer(data.status),
            borderRadius: 50,
            paddingHorizontal: 5,
            paddingVertical: 1,
          }}
        >
          {data.status}
        </ThemeText>
      </View>
      <View style={{ marginTop: 5, width: "100%" }}>
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <FontAwesome name="balance-scale" size={10} color="#1c4fd4" />{" "}
          {data?.max_capacity}
          kg Load Capacity
        </ThemeText>

        {data.assigned_driver && (
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <Entypo name="user" size={10} color="#0f9d57" />{" "}
            {data?.assigned_driver}
          </ThemeText>
        )}

        {data.driver_contact && (
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <Entypo name="phone" size={10} color="#0f9d57" />{" "}
            {data?.driver_contact}
          </ThemeText>
        )}

        {data.driver_email && (
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <Entypo name="email" size={10} color="#0f9d57" />{" "}
            {data?.driver_email}
          </ThemeText>
        )}

        {data.assigned_route && (
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <Feather name="map-pin" size={10} color="#ea580c" />
            <View
              style={{
                flexDirection: "row",
                gap: 5,
                marginTop: 5,
                marginLeft: 5,
              }}
            >
              {data?.assigned_route?.map((item: any, key: number) => (
                <ThemeText
                  type="h8"
                  key={key}
                  color="lgray"
                  fontStyle="regular"
                >
                  {item.name}
                </ThemeText>
              ))}
            </View>
          </ThemeText>
        )}
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 5,
          marginTop: 3,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <TouchableOpacity
            style={styles.pause}
            onPress={handleNavigate}
          >
            <Entypo name="map" size={19} color="#1c4fd4" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.pause, { borderColor: "#0f9d57" }]}
            onPress={handleOpen}
          >
            <MaterialIcons name="feedback" size={19} color="#0f9d57" />
          </TouchableOpacity>
        </View>

        <View style={{ alignItems: "flex-end", flexDirection: "row", gap: 5 }}>
          <ThemeText
            type="h8"
            color="white"
            fontStyle="medium"
            style={{
              backgroundColor: colorDeterminer(wasteStatus),
              borderRadius: 50,
              paddingHorizontal: 5,
              paddingVertical: 1,
            }}
          >
            {wasteStatus}
          </ThemeText>

          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <FontAwesome name="truck" size={12} color="#0f9d57" />{" "}
            {data?.truck_company}
          </ThemeText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontFamily: "regular",
    width: "100%",
  },
  pause: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 4,
    paddingHorizontal: 6,
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#1c4fd4",
    fontFamily: "regular",
    width: "auto",
    flexDirection: "row",
    gap: 2,
    alignItems: "center",
  },
});
