import { View, StyleSheet } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';
import ThemeText from "../ThemeText";

export default function AverageEffeciency() {
     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Average Efficiency</ThemeText>
             <Entypo name="location-pin" size={15} color="#0f9d57" />
           </View>

           <ThemeText type="h6" color="dgray" fontStyle="semi">
            70%
           </ThemeText>

           <ThemeText type="h8" color="dgray" fontStyle="semi">
           +5% from last month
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