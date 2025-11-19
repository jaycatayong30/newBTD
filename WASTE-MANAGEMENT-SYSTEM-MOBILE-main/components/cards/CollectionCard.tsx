import { View, StyleSheet } from "react-native";
import ThemeText from "../ThemeText";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function CollectionCard({data} :any) {
  const colorDeterminer = () => {
    if (data?.status === "Completed") {
      return "#0f9d57";
    } else if (data?.status === "Under Review") {
      return "#ea580c";
    } else {
      return "red";
    }
  }
 
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ThemeText type="h7" color="dgray" fontStyle="medium" >
          {data?.route}
        </ThemeText>
        <ThemeText
          type="h8"
          color="white"
          fontStyle="medium"
          style={{
            backgroundColor: colorDeterminer(),
            borderRadius: 50,
            paddingHorizontal: 5,
            paddingVertical: 1,
          }}
        >
          {data?.status}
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
          <Entypo name="time-slot" size={10} color="#888" /> {data?.time.start} - {data?.time.end}
        </ThemeText>
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <FontAwesome name="balance-scale" size={10} color="#888" /> {data?.waste_vol} kg
        </ThemeText>
      </View>

      <View style={{ gap : 2 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <Entypo name="location" size={10} color="#888" /> {data?.coord.latitude}, {data?.coord.longitude}
          </ThemeText>
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <Feather name="camera" size={10} color="#888" /> 1 photo
          </ThemeText>
        </View>

        <ThemeText type="h8" color="lgray" fontStyle="regular" >
          <Feather name="truck" size={10} color="#888" />
         {""} { data?.truck_company} - {data?.truck}
        </ThemeText>

        
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <Feather name="clock" size={10} color="#888" />
         {" "}Start {data.start_time} - End {data?.finished_time}
        </ThemeText>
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
});
