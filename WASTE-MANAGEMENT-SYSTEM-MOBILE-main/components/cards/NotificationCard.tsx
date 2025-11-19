import { View, StyleSheet } from "react-native";
import ThemeText from "../ThemeText";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
export default function NotificationCard() {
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
          Incident Report
        </ThemeText>
        <ThemeText
          type="h8"
          color="white"
          fontStyle="medium"
          style={{
            backgroundColor: "#dc2626",
            borderRadius: 50,
            paddingHorizontal: 5,
            paddingVertical: 1,
          }}
        >
          Alert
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
         Imediate Response Required Truck Breakdown
        </ThemeText>
       
      </View>

      <View style={{ gap : 2 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <Entypo name="location" size={10} color="#888" /> 14.5764, 121.0851
          </ThemeText>
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            <Feather name="camera" size={10} color="#888" /> 2 photos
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
});
