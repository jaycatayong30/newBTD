import { View, StyleSheet } from "react-native";
import ThemeText from "../ThemeText";
import Entypo from "@expo/vector-icons/Entypo";

import FontAwesome from "@expo/vector-icons/FontAwesome";
export default function TruckReportCard({ data }: any) {
  const dateFormatter = (date: any) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
        <ThemeText
          type="h7"
          color="dgray"
          numberOfLines={1}
          ellipsizeMode="tail"
          style={{ width: 200 }}
          fontStyle="medium"
        >
          {data.truck} - {data.route}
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
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
          marginTop: 2,
        }}
      >
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <Entypo name="time-slot" size={10} color="#888" />
          {data.time.start} - {data.time.end}
        </ThemeText>
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <FontAwesome name="calendar" size={10} color="#888" />{" "}
          {dateFormatter(data.created_at)}
        </ThemeText>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
          marginTop: 2,
        }}
      >
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <Entypo name="time-slot" size={10} color="#888" />
          Start {data.start_time} - End {data.finished_time}
        </ThemeText>

        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <FontAwesome name="truck" size={10} color="#888" /> {data.waste_vol}{" "}
          kg
        </ThemeText>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          marginTop: 5,
        }}
      >
        <ThemeText type="h8" color="llgray" fontStyle="regular">
          Report By {data.inspector}
        </ThemeText>
      </View>

      <ThemeText type="h8" color="llgray" fontStyle="regular">
        {data.description}
      </ThemeText>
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
});
