import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import AntDesign from '@expo/vector-icons/AntDesign';
import ThemeText from "../ThemeText";
import { useEffect, useState } from "react";
import { routesAtom, useSetAtom } from "@/hooks/atoms";
import supabase from "@/hooks/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
export default function CurrentTask() {
  const [routeData, setData] = useState<any>([]);
  const setRoutes = useSetAtom(routesAtom);
  useEffect(() => {
    const GET = async () => {
      const id = await AsyncStorage.getItem("route");
      
      const { data, error }: any = await
       supabase.from("routes")
       .select("*")
       .or("collection_status.eq.Started, collection_status.eq.Paused")
       .eq("id", id)
       .single()
      
      if (error) {
        console.log(error);
      }
      setData(data);
      setRoutes(data);
    }

    GET();
  },[])



  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 5,
          justifyContent: "flex-start",
        }}>
          
        <FontAwesome name="location-arrow" size={24} color="#ea580c" />

        <ThemeText type="h7" color="dgray" fontStyle="medium">
          Current Route:  {routeData?.route || "No selected route yet"}
        </ThemeText>
       
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        

        <View>
          <ThemeText style={{ textAlign: "left", marginLeft:5 }} type="h8" color="dgray" fontStyle="medium">
           Start Time
          </ThemeText>

          <ThemeText
            type="h8"
            color="orange"
            fontStyle="medium"
            style={{ textAlign: "left", marginLeft: 5}}
          >
             {routeData?.time?.start || "No selected route yet"} - {routeData?.time?.end}
          </ThemeText>
        </View>
      </View>

       <View>
          <ThemeText  style={{ textAlign: "left", marginLeft: 5}} type="h8" color="dgray" fontStyle="medium">
            Collection Schedule
          </ThemeText>

          <ThemeText
            type="h8"
            color="orange"
            fontStyle="medium"
            style={{ textAlign: "left", marginLeft: 5, width : "59%" }}
          >
             {routeData?.schedule?.toString() || "No selected route yet"}
          </ThemeText>
        </View>

       {routeData && (
         <View style={{ marginTop: 10, flexDirection: "row", 
         alignItems: "center", gap: 5, position : "absolute", right : 10, top : 43}}>
        <TouchableOpacity onPress={() => router.push("/route-viewer")} style={styles.seeLocation}>
          <FontAwesome name="location-arrow" size={15} color="#f9fafb" />
          <Text
            style={{
              color: "#f9fafb",
              textAlign: "center",
              fontFamily: "regular",
              fontSize: 12,
            }}>
            See Route
          </Text>
        </TouchableOpacity>
 
      </View>
      )}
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
    width: "100%",
  },
  seeLocation: {
    backgroundColor: "#ea580c",
    padding: 8,
    borderRadius: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    
  },
  logCollection: {
       backgroundColor: "#f9fafb",
    borderRadius: 5,
        padding: 7,
    borderWidth: 1,
    borderColor: "#d1d5db",
     flexDirection: "row",
    alignItems: "center",
    gap: 4,
  }
});
