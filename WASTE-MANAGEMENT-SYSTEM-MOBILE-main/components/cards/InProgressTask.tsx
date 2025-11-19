import { View, StyleSheet, TouchableOpacity } from "react-native";
import ThemeText from "../ThemeText";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";

export default function InProgressTask() {
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ThemeText type="h7" color="dgray" fontStyle="medium">
          Barangay Addition Hills - Zone 1
        </ThemeText>
        <ThemeText
          type="h8"
          color="white"
          fontStyle="medium"
          style={{
            backgroundColor: "#ea580c",
            borderRadius: 50,
            paddingHorizontal: 5,
            paddingVertical: 1,
          }}
        >
          In Progress
        </ThemeText>
      </View>
      <View>
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <Entypo name="time-slot" size={10} color="#888" /> 06:00 AM - 08:30 AM
        </ThemeText>
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <Feather name="map-pin" size={10} color="#888" /> 45/50 collections
        </ThemeText>
      </View>

      <View style={{flexDirection : "row", alignItems : "center", justifyContent : "flex-end"}}>
      <TouchableOpacity style={styles.pause}>
        <Feather name="pause" size={20} color="#4b5563" />
        <ThemeText type="h8" color="dgray" fontStyle="medium">Pause</ThemeText>
      </TouchableOpacity>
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
  pause : {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 4,
    paddingHorizontal : 10,
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontFamily: "regular",
    width: "auto",
    flexDirection : "row",
    gap : 2,
    alignItems : "center"
  
  }
});
