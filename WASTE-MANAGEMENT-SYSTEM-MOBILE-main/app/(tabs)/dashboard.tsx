import { View, ScrollView, StyleSheet, RefreshControl } from "react-native";
import ThemeText from "@/components/ThemeText";
import ThemeView from "@/components/ThemeView";
import TruckStatus from "@/components/cards/TruckStatus";
import TodayProgress from "@/components/cards/TodayProgress";
import SubmitEmergency from "@/components/modal/SubmitEmergency";
import CurrentTask from "@/components/cards/CurrentTask";
import TodayTaskCard from "@/components/cards/TodayTaskCard";
import ThemeButton from "@/components/ThemeButton";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
import { emergencyAtom } from "@/hooks/atoms";
import { useAtom } from "@/hooks/atoms";
export default function Dashboard() {
  const [routes, setRoutes] = useState<any>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [emergency, setEmergency] = useAtom(emergencyAtom);
  const day = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const currentDay = day[new Date().getDay()];

  useEffect(() => {
    const GET = async () => {
      const name = await AsyncStorage.getItem("name");

      const { data, error } = await supabase
        .from("routes")
        .select("*")
        .eq("assigned_driver", name);

      if (error) {
        console.log(error);
      }

      setRoutes(data);
    };

    GET();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    setTimeout(() => {
      const GET = async () => {
        const name = await AsyncStorage.getItem("name");

        const { data, error } = await supabase
          .from("routes")
          .select("*")
          .eq("assigned_driver", name);

        if (error) {
          console.log(error);
        }

        setRoutes(data);
      };

      GET();
      setRefreshing(false);
    }, 2000);
  }, []);

 
  return (
    <View style={{ flex: 1, height: "100%" }}>
      <ThemeView style={{ flex: 1, paddingBottom: 20, height: "100%" }}>
        <View
          style={{
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View>
            <ThemeText
              type="h2"
              color="dgray"
              fontStyle="medium"
              style={{ textAlign: "left", width: "100%" }}
            >
              Driver Dashboard
            </ThemeText>
            <ThemeText
              type="h6"
              color="lgray"
              fontStyle="medium"
              style={{ textAlign: "left", width: "100%" }}
            >
              Today's routes and collection schedule
            </ThemeText>
          </View>
          <ThemeButton
            type="h6"
            color="red"
            onPress={() => setEmergency(true)}
            textColor="white"
            style={{ padding: 6 }}
          >
            <MaterialCommunityIcons name="ambulance" size={20} color="white" />
          </ThemeButton>
        </View>
        <View style={{ width: "100%", marginTop: 5, height: "95%" }}>
          <View style={{ width: "100%", flexDirection: "row", gap: 5 }}>
            <TruckStatus />
            <TodayProgress />
          </View>
          <CurrentTask />

          <ThemeText
            type="h4"
            color="dgray"
            fontStyle="medium"
            style={{ textAlign: "left", width: "100%", marginTop: 5 }}
          >
            Today's Schedule
          </ThemeText>
          <ThemeText
            type="h6"
            color="lgray"
            fontStyle="medium"
            style={{ textAlign: "left", width: "100%" }}
          >
            Your assigned routes for today
          </ThemeText>

          <ScrollView
            style={styles.container}
            contentContainerStyle={{ padding: 1, paddingBottom: 10 }}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
          >
            {routes?.length > 0 &&
              routes
                .filter((route: any) => route.schedule.includes(currentDay))
                .map((data: any, index: number) => (
                  <TodayTaskCard data={data} key={index} />
                ))}
          </ScrollView>
        </View>
      </ThemeView>
      {emergency && <SubmitEmergency />}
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
    flex: 1,
  },
});
