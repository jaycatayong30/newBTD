import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { Entypo, FontAwesome } from "@expo/vector-icons";
import ThemeText from "../ThemeText";
import supabase from "@/hooks/supabase";
import { useSetAtom } from "jotai";
import { csvData } from "@/hooks/atoms";

const TruckScheduleList = () => {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const setCsvData = useSetAtom(csvData);

  const limit = 10;

  const fetchSchedules = useCallback(async (pageNum: number) => {
    setLoading(true);
    const { data, error } = await supabase
      .from("routes")
      .select("route, schedule, time, assigned_driver, assigned_truck")
      .range(pageNum * limit, (pageNum + 1) * limit - 1);

    if (error) {
      console.log(error);
    } else if (data) {
      setSchedules((prev) => [...prev, ...data]);
      setCsvData((prev: any) => [...(prev || []), ...data]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchSchedules(0);
  }, [fetchSchedules]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const isBottom =
      layoutMeasurement.height + contentOffset.y >= contentSize.height - 20; // 20px threshold
    if (isBottom && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchSchedules(nextPage);
    }
  };

  const day = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <View style={{ width: "100%", marginTop: 5, height: "87%" }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 1, paddingBottom: 50 }}
        onScroll={handleScroll}
        scrollEventThrottle={200}
      >
        {day.map((day, index) => (
          <View key={index}>
            <ThemeText
              type="h4"
              color="dgray"
              fontStyle="medium"
              style={{ marginTop: 10 }}
            >
              {day}
            </ThemeText>

            {schedules
              ?.filter((schedule: any) => schedule.schedule.includes(day))
              .map((schedule: any, idx: number) => (
                <View
                  key={`${day}-${idx}`}
                  style={{
                    backgroundColor: "#f9fafb",
                    borderRadius: 5,
                    padding: 10,
                    marginTop: 5,
                    borderWidth: 1,
                    borderColor: "#d1d5db",
                    width: "100%",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <ThemeText
                      type="h7"
                      color="dgray"
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      style={{ width: 200 }}
                      fontStyle="medium"
                    >
                      {schedule.route} - {schedule.assigned_truck}
                    </ThemeText>
                    <ThemeText
                      type="h8"
                      color="white"
                      fontStyle="medium"
                      style={{
                        backgroundColor: "#2563eb",
                        borderRadius: 50,
                        paddingHorizontal: 5,
                        paddingVertical: 1,
                      }}
                    >
                      Scheduled
                    </ThemeText>
                  </View>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 5,
                      marginTop: 2,
                    }}
                  >
                    <ThemeText type="h8" color="lgray" fontStyle="regular">
                      <Entypo name="time-slot" size={10} color="#888" />{" "}
                      {schedule.time.start} - {schedule.time.end}
                    </ThemeText>
                    <ThemeText type="h8" color="lgray" fontStyle="regular">
                      <FontAwesome name="user" size={10} color="#888" />{" "}
                      {schedule.assigned_driver}
                    </ThemeText>
                  </View>
                </View>
              ))}
          </View>
        ))}

        {loading && (
          <ThemeText
            type="h8"
            color="lgray"
            fontStyle="regular"
            style={{ textAlign: "center", marginVertical: 10 }}
          >
            Loading more...
          </ThemeText>
        )}
      </ScrollView>
    </View>
  );
};

export default TruckScheduleList;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 1,
    marginTop: 5,
    fontFamily: "regular",
    width: "100%",
    flex: 1,
  },
});
