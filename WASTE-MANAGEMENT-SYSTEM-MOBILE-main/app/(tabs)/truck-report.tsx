import { View, StyleSheet, TouchableOpacity } from "react-native";
import ThemeText from "@/components/ThemeText";
import ThemeView from "@/components/ThemeView";
import TruckReportList from "@/components/layout/TruckReportList";
import TruckScheduleList from "@/components/layout/TruckScheduleList";
import { useEffect, useState } from "react";
import ThemeButton from "@/components/ThemeButton";
import Feather from "@expo/vector-icons/Feather";
import DailyRecord from "@/components/layout/DailyRecord";
import supabase from "@/hooks/supabase";
 
import { useAtom } from "jotai";

import { exportToCSV } from "@/utils/general";
import { csvData } from "@/hooks/atoms";
export default function TruckReport() {
  const [currentTab, setCurrentTab] = useState(0);
  const [csvRaw] = useAtom(csvData);
  const handleDetermineTab = (index: number) => {
    setCurrentTab(index);
  };

  const titles = [
    {
      name: "Truck Report History",
      desc: "See detailed daily records and schedules of trucks",
    },
    { name: "Daily Record", desc: "View daily collected waste volumes" },
    { name: "Weekly Report", desc: "View assigned trucks for the week" },
  ];

  const [wasteData, setWasteData] = useState<any>([]);

  useEffect(() => {
    const GET = async () => {
       
      const { data } = await supabase
        .from("waste")
        .select(
          "id, created_at, waste_vol,inspector, schedule,truck,driver,route, time, finished_time, coord, status, truck_company, start_time, description, feedback"
        ).eq("status", "Completed")
        .order("created_at", { ascending: false });
       

       

      setWasteData(data);
    };

    GET();
  }, []);

  
  const handlePerformExport = () => {
    console.log(currentTab)
    if (currentTab == 0) {
      exportToCSV(wasteData, "truck-report-list");  
    } else if (currentTab == 1) {
      exportToCSV(wasteData, "daily-waste-record");
    }else if (currentTab == 2) {
      exportToCSV(csvRaw, "truck-schedule-list");
    }
  };

   

  return (
    <ThemeView style={{ flex: 1, paddingBottom: 20, height: "100%" }}>
      <View
        style={{
          width: "100%",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <View>
            <ThemeText
              type="h2"
              color="dgray"
              fontStyle="medium"
              style={{ textAlign: "left", width: "100%" }}
            >
              {titles[currentTab].name}
            </ThemeText>
            <ThemeText
              type="h7"
              color="lgray"
              fontStyle="medium"
              style={{ textAlign: "left", width: "90%" }}
            >
              {titles[currentTab].desc}
            </ThemeText>
          </View>

          <ThemeButton
            type="h6"
            color="dgray"
            onPress={() => handlePerformExport()}
            textColor="white"
            style={{ padding: 6 }}
          >
            <Feather name="download" size={19} color="white" />
          </ThemeButton>
        </View>

        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginTop: 10,
            justifyContent: "flex-start",
            width: "100%",
          }}
        >
          <TouchableOpacity
            onPress={() => {
              handleDetermineTab(0);
            }}
            style={styles.button}
          >
            <ThemeText type="h8" color="dgray" fontStyle="regular">
              Truck Report History
            </ThemeText>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              handleDetermineTab(1);
            }}
            style={styles.button}
          >
            <ThemeText type="h8" color="dgray" fontStyle="regular">
              Daily Record
            </ThemeText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              handleDetermineTab(2);
            }}
            style={styles.button}
          >
            <ThemeText type="h8" color="dgray" fontStyle="regular">
              Truck Schedules
            </ThemeText>
          </TouchableOpacity>
        </View>
      </View>

      {currentTab === 0 && <TruckReportList data={wasteData} />}
      {currentTab === 1 && <DailyRecord data={wasteData} />}
      {currentTab === 2 && <TruckScheduleList />}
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
  button: {
    padding: 5,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#d1d5db",
    maxWidth: "100%",
  },
});
