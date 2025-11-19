import { View, StyleSheet } from "react-native";
import Feather from '@expo/vector-icons/Feather';
import ThemeText from "../ThemeText";
import { useEffect, useState } from "react";
import supabase from "@/hooks/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TodayCollection() {
  const [data, setData] = useState([]);
 const day = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  const currentDay = day[new Date().getDay()]
  useEffect(() => {
   
    const GET = async () => {
        const name = await AsyncStorage.getItem("name");
      const { data, error }: any = await supabase
      .from("waste")
      .select("id, schedule")
      .eq("driver", name)

      if (error) {
        console.log(error);
      }

    
      setData(data);
    }
    GET();
  }, [])

 

     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Today's Collections</ThemeText>
             <Feather name="database" size={15} color="#ea580c" />
           </View>

           <ThemeText type="h6" color="dgray" fontStyle="semi">
             {data?.length}
           </ThemeText>

           <ThemeText type="h8" color="dgray" fontStyle="semi">
            Out of {data?.filter((data : any)=> data?.schedule?.includes(currentDay)).length} planned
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