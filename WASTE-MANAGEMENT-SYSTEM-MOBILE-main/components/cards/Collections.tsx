import { View, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";
import ThemeText from "../ThemeText";
import Entypo from '@expo/vector-icons/Entypo';
export default function Collections() {
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ThemeText type="h7" color="lgray" fontStyle="regular">
          Collections
        </ThemeText>
       <Entypo name="location-pin" size={17} color="#1c4fd4" />
      </View>

      <ThemeText type="h6" color="dgray" fontStyle="semi">
        73
      </ThemeText>

      <ThemeText type="h8" color="green" fontStyle="semi">
        Out of 150 planned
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
    width: "49%",
  },
});
