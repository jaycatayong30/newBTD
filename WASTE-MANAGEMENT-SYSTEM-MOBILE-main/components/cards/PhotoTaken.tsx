import { View, StyleSheet } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';
import ThemeText from "../ThemeText";

export default function PhotoTaken() {
     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Photo Taken</ThemeText>
             <Entypo name="camera" size={15} color="#4b5563" />
           </View>

           <ThemeText type="h6" color="dgray" fontStyle="semi">
            15
           </ThemeText>

           <ThemeText type="h8" color="dgray" fontStyle="semi">
            Evidence photos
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