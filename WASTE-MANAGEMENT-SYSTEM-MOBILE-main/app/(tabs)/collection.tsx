import { View, ScrollView, StyleSheet, RefreshControl } from "react-native";
import ThemeText from "@/components/ThemeText";
import ThemeView from "@/components/ThemeView";

import TodayCollection from "@/components/cards/TodayCollection";
import TotalWeight from "@/components/cards/TotalWeight";

import CollectionCard from "@/components/cards/CollectionCard";
import { useCallback, useEffect, useState } from "react";
import supabase from "@/hooks/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function Collection() {
  const [refreshing, setRefreshing] = useState(false);
  function dateFormatter(dateInput: any) {
    const date = new Date(dateInput);

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  const GET = async () => {
    const name = await AsyncStorage.getItem("name");
    const { data, error }: any = await supabase
      .from("waste")
      .select(
        "id, created_at, waste_vol, schedule,truck,driver,route, time, finished_time, coord, status, truck_company, start_time"
      )
      .eq("driver", name)
       .order("created_at", { ascending: false })

    if (error) {
      console.log(error);
    }
    if (data) {
      setData(data);
    }
  };

  const [data, setData] = useState([]);
  useEffect(() => {
    GET();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    setTimeout(() => {
      GET();

      setRefreshing(false);
    }, 2000);
  }, []);

  return (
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
      </View>

      <View style={{ width: "100%", marginTop: 5, height: "95%" }}>
        <View style={{ width: "100%", flexDirection: "row", gap: 5 }}>
          <TodayCollection />
          <TotalWeight />
        </View>

        <ThemeText
          type="h4"
          color="dgray"
          fontStyle="medium"
          style={{ textAlign: "left", width: "100%", marginTop: 8 }}
        >
          Recent Collections
        </ThemeText>
        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={{ textAlign: "left", width: "100%", marginBottom: 8 }}
        >
          Collections logged during your current route
        </ThemeText>

        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          style={styles.container}
          contentContainerStyle={{ padding: 1, paddingBottom: 10 }}
        >
          {data
            .filter((item: any) => {
              const date = dateFormatter(item.created_at);
              const today = dateFormatter(new Date());
              return date === today;
            })
            .map((item: any, index) => {
              return <CollectionCard key={index} data={item} />;
            })}
        </ScrollView>
      </View>
    </ThemeView>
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
