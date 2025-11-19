import { View, StyleSheet } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';
import ThemeText from "../ThemeText";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";

export default function AverageRating() {
  const [average, setData] = useState<any>(0);
  
    useEffect(()=>{
       const GET = async () => {
          const name = await AsyncStorage.getItem("name");
          const { data, error }: any = await supabase
          .from("waste")
          .select("feedback")
          .eq("driver", name)
          if (error) {
            console.log(error);
          }
          const average : any = (data.reduce((a: any, b: any) => parseInt(a) + parseInt(b.feedback), 0) / data.length).toFixed(2);

          setData(average);
       }
       GET();
    },[])
  
     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Average Rating</ThemeText>
             <Entypo name="star" size={15} color="#ea580c" />
           </View>

           <ThemeText type="h6" color="dgray" fontStyle="semi">
            {average}
           </ThemeText>

           <ThemeText type="h8" color="dgray" fontStyle="semi">
            Average Inspector rating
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