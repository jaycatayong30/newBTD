import { View, StyleSheet } from "react-native";

import ThemeText from "../ThemeText";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function FuelLevel() {
     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Fuel Level</ThemeText>
             <MaterialIcons name="local-gas-station" size={17} color="#ea580c" />
           </View>

           <ThemeText type="h6" color="green" fontStyle="semi">
             75%
           </ThemeText>

           <ThemeText type="h8" color="dgray" fontStyle="semi">
             Good for today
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