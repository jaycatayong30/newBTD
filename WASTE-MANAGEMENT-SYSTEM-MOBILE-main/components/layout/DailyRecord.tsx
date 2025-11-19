import React, { useEffect } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import {
  Entypo,
  FontAwesome5,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import ThemeText from "../ThemeText";
 
const DailyRecord = ({data} : any) => {
  const dateFormatter = (date: any) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }
  const day = [
     "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    
  ];

  const dayNumeric = [0, 1, 2, 3, 4, 5, 6];

 
  return (
    <View style={{ width: "100%", marginTop: 5, height: "87%" }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: 1, paddingBottom: 10 }}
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
            {data
              .filter((record : any) => {
                const date = new Date(record.created_at).getDay();
                return date == dayNumeric[index];
              })
              .map((record : any, idx : any) => (
                <View
                  key={idx}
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
                    <ThemeText type="h7" color="dgray" fontStyle="medium">
                      {record.route}
                    </ThemeText>
                    <ThemeText
                      type="h8"
                      color="white"
                      fontStyle="medium"
                      style={{
                        backgroundColor: "#16a34a",
                        borderRadius: 50,
                        paddingHorizontal: 5,
                        paddingVertical: 1,
                      }}
                    >
                      Recorded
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
                    <View style={{ width: "100%", flexDirection: "row", alignItems : "flex-end", justifyContent: "space-between" }}>
                      <View>
                        <ThemeText type="h8" color="lgray" fontStyle="regular">
                          <MaterialCommunityIcons
                            name="scale-bathroom"
                            size={10}
                            color="#888"
                          />{" "}
                          {record.waste_vol} kg
                        </ThemeText>
                        <ThemeText type="h8" color="lgray" fontStyle="regular">
                          <FontAwesome5
                            name="user-alt"
                            size={10}
                            color="#888"
                          />{" "}
                          {record.driver}
                        </ThemeText>
                      </View>

                        <ThemeText type="h8" color="lgray" fontStyle="regular">
                            <FontAwesome5
                            name="calendar-alt"
                            size={10}
                            color="#888"
                            />{" "}
                            {dateFormatter(record.created_at)}
                        </ThemeText>
                    </View>
                  </View>
                </View>
              ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default DailyRecord;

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
