import { View, StyleSheet } from "react-native";
import Feather from '@expo/vector-icons/Feather';
import ThemeText from "../ThemeText";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";


export default function TodayProgress() {
  const   [routes, setRoutes] = useState<any>([]);
   const day = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  const currentDay = day[new Date().getDay()]
    useEffect(() => {
      const GET = async () => {
        const name = await AsyncStorage.getItem("name");
        const { data, error }: any = await supabase
        .from("routes")
        .select("schedule")
        .eq("assigned_driver", name)
        if (error) {
          console.log(error);
        }
        setRoutes(data);
      }
      GET();
    }, [])
     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Today's Routes</ThemeText>
             <Feather name="check-circle" size={15} color="#0f9d57" />
           </View>

           <ThemeText type="h6" color="dgray" fontStyle="semi">
             {routes?.filter((route : any)=> route.schedule.includes(currentDay)).length}
           </ThemeText>

           <ThemeText type="h8" color="green" fontStyle="semi">
            Scheduled routes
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