import { View, StyleSheet } from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import ThemeText from "../ThemeText";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";

export default function TotalWeight() {
  const [data, setData] = useState([]);
   const day = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  const currentDay = day[new Date().getDay()]
  useEffect(() => {
    const GET = async () => {
      const name = await AsyncStorage.getItem("name");
      const { data, error }: any = await supabase
        .from("waste")
        .select("id, waste_vol, schedule")
        .eq("driver", name);

      if (error) {
        console.log(error);
      }

      setData(data);
    };
    GET();
  }, []);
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
          Total Weight
        </ThemeText>
        <FontAwesome name="balance-scale" size={15} color="#1c4fd4" />
      </View>
      <ThemeText type="h6" color="dgray" fontStyle="semi">
        {data
          .filter((item: any) => item.schedule.includes(currentDay))
           .map((item: any) => item.waste_vol)
          .reduce((a: any, b: any) => parseInt(a) + parseInt(b), 0)}
        kg
      </ThemeText>

      <ThemeText type="h8" color="dgray" fontStyle="semi">
        Collected today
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
