import { View, StyleSheet } from "react-native";
import ThemeText from "../ThemeText";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
import { useEffect, useState } from "react";
export default function TotalCollectionCard() {
   const [total, setData] = useState(0);
    const GET = async () => {
          const name = await AsyncStorage.getItem("name");
          const { data, error }: any = await supabase
          .from("waste")
          .select("id, created_at")
          .eq("driver", name)
          if (error) {
            console.log(error);
          }
            const total = data.filter((item : any) => {
            const date = new Date().getMonth() + 1;
            const month = new Date(item.created_at).getMonth() + 1;
            return date == month;

          }).length;
        
          setData(total);
       }
    useEffect(()=>{
      
       GET();
    },[])
 
  
     return (
        <View style={styles.container}>
           <View style={{flexDirection : "row", alignItems : "center", justifyContent : "space-between"}}>
             <ThemeText type="h7" color="lgray" fontStyle="regular">Total Collections</ThemeText>
             <FontAwesome name="balance-scale" size={15} color="#1c4fd4" />
           </View>

           <ThemeText type="h6" color="dgray" fontStyle="semi">
            {total}
           </ThemeText>

           <ThemeText type="h8" color="dgray" fontStyle="semi">
           Last 30 days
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