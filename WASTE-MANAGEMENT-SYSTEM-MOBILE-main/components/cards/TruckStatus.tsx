import { View, StyleSheet, Text } from "react-native";
import Feather from '@expo/vector-icons/Feather';
import ThemeText from "../ThemeText";

export default function TruckStatus() {
     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Truck Status</ThemeText>
             <Feather name="truck" size={15} color="#ea580c" />
           </View>

           <ThemeText type="h6" color="green" fontStyle="semi">
             Active
           </ThemeText>

           <ThemeText type="h8" color="lgray" fontStyle="semi">
             truck status is active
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