import { View, StyleSheet } from "react-native";
import ThemeText from "../ThemeText";
import FontAwesome from "@expo/vector-icons/FontAwesome";
export default function DistanceCovered() {
     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Distance Covered</ThemeText>
             <FontAwesome name="map-marker" size={15} color="#1c4fd4" />
           </View>

           <ThemeText type="h6" color="dgray" fontStyle="semi">
            172
           </ThemeText>

           <ThemeText type="h8" color="dgray" fontStyle="semi">
             Total distance
           </ThemeText>
        </View>
     )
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
    width : "49%"
  },
})