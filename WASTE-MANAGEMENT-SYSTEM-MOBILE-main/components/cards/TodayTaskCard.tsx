import { View, StyleSheet, TouchableOpacity } from "react-native";
import ThemeText from "../ThemeText";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import { router } from "expo-router";
import { routesAtom, useSetAtom } from "@/hooks/atoms";
import supabase from "@/hooks/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function TodayTaskCard({ data }: any) {
  const setRoutes = useSetAtom(routesAtom);
  const status: any = {
    "In Progress": "#ea580c",
    Completed: "#0f9d57",
    Pending: "#dc2626",
  };

  const handleRedirect = async () => {
    const { error } = await supabase
      .from("routes")
      .update({
        collection_status: "Started",
        time_start: new Date().toLocaleTimeString(),
      })
      .eq("id", data?.id);

    console.log(error);

    setRoutes(data);
    AsyncStorage.setItem("route", data.id);
    router.push("/route-viewer");
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ThemeText type="h7" color="dgray" fontStyle="medium">
          {data?.route}
        </ThemeText>
        <ThemeText
          type="h8"
          color="white"
          fontStyle="medium"
          style={{
            backgroundColor: status[data?.collection_status],
            borderRadius: 50,
            paddingHorizontal: 5,
            paddingVertical: 1,
          }}
        >
          {data?.collection_status}
        </ThemeText>
      </View>
      <View>
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <Entypo name="time-slot" size={10} color="#888" /> {data?.time.start}{" "}
          - {data?.time.end}
        </ThemeText>
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <Feather name="map-pin" size={10} color="#888" />{" "}
          {data.assigned_route[0].coords.length || 0} collection routes
        </ThemeText>

        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-start",
            }}
          >
            <Feather
              name="calendar"
              size={10}
              color="#888"
              style={{ marginRight: 2 }}
            />
            {data.schedule.map((item: any, index: number) => {
              const shortened =
                item.length > 0
                  ? item.slice(0, Math.floor(item.length / 2.5))
                  : item;
              return (
                <View key={index} style={{ marginRight: 2 }}>
                  <ThemeText type="h8" color="lgray" fontStyle="regular">
                    {shortened}
                  </ThemeText>
                </View>
              );
            })}
          </View>
        </ThemeText>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <Feather
            name="user"
            size={10}
            color="#888"
            style={{ marginRight: 2 }}
          />
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            {data.assigned_driver} - {data.assigned_truck}
          </ThemeText>
        </View>

        {data?.collection_status != "Completed" && (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            <TouchableOpacity
              style={[
                styles.pause,
                {
                  borderColor:
                    data.collection_status == "Started" ? "#0f9d57" : "#ea580c",
                },
              ]}
              onPress={() => handleRedirect()}
            >
              <Entypo
                name="controller-play"
                size={22}
                color={
                  data.collection_status == "Started" ? "#0f9d57" : "#ea580c"
                }
              />

              <ThemeText
                type="h8"
                color={data.collection_status == "Started" ? "green" : "orange"}
                fontStyle="medium"
              >
                {data.collection_status == "Started" ? "Continue" : "Start"}
              </ThemeText>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontFamily: "regular",
    width: "100%",
  },
  pause: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 2,
    paddingHorizontal: 10,
    marginTop: 5,
    borderWidth: 1,
    borderColor: "#0f9d57",
    fontFamily: "regular",
    width: "auto",
    flexDirection: "row",
    gap: 2,
    alignItems: "center",
    position: "absolute",
    right: 5,
    top: -52,
  },
});
