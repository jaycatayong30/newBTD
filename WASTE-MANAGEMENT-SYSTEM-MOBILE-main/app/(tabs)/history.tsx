import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
  RefreshControl,
} from "react-native";
import ThemeText from "@/components/ThemeText";
import ThemeView from "@/components/ThemeView";

import TotalCollectionCard from "@/components/cards/TotalCollectionCard";

import AverageRating from "@/components/cards/AverageRating";
import Octicons from "@expo/vector-icons/Octicons";
import ThemeInput from "@/components/ThemeInput";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

import { useCallback, useEffect, useState } from "react";
import RouteHistoryCard from "@/components/cards/RouteHistoryCard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
export default function History() {
  const [date, setDate] = useState<Date>(new Date());
  const [show, setShow] = useState<boolean>(false);
  const [data, setData] = useState<any>([]);
  const [search, setSearch] = useState<any>({
    status: "",
    date: "",
    route: "",
  });
  const dateFormatter = (date: any) => {
    const options: any = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date(date).toLocaleDateString("en-US", options);
  };
  const onChange = (
    event: DateTimePickerEvent,
    selectedDate?: Date | undefined
  ) => {
    setShow(Platform.OS === "ios");
    if (selectedDate) {
      setSearch((prev: any) => ({
        ...prev,
        date: dateFormatter(selectedDate),
      }));
      setDate(selectedDate);
    }
  };
  const [openDropdown, setOpenDropdown] = useState("");
  const [dropdownValue, setDropdownValue] = useState({
    incidentType: "",
    status: "",
  });
  const status = [
    "All Status",
    "Completed",
    "Under Review",
    "In Progress",
    "Pending",
  ];

  const handleSetSelect = (name: string, value: string) => {
    setOpenDropdown("");
    setSearch((prev: any) => ({
      ...prev,
      status: value,
    }));
    setDropdownValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const GET = async () => {
    const name = await AsyncStorage.getItem("name");
    const { data, error }: any = await supabase
      .from("waste")
      .select(
        "id, created_at, waste_vol,description,inspector,route_completion, schedule,truck,driver,route, time, finished_time, coord, status, truck_company, start_time, description, feedback"
      )
      .eq("driver", name)
       .order("created_at", { ascending: false })

    if (error) {
      console.log(error);
    }

    setData(data);
    data;
  };

  useEffect(() => {
    GET();
  }, []);

  const [refreshing, setRefreshing] = useState(false);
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
            Route History
          </ThemeText>
          <ThemeText
            type="h7"
            color="lgray"
            fontStyle="medium"
            style={{ textAlign: "left", width: "100%" }}
          >
            View your past routes and performance metrics
          </ThemeText>
        </View>
      </View>

      <View style={{ width: "100%", marginTop: 5, height: "95%" }}>
        <View style={{ width: "100%", flexDirection: "row", gap: 5 }}>
          <AverageRating />
          <TotalCollectionCard />
        </View>

        <View style={{ width: "100%" }}>
          <ThemeInput
            onChangeValue={setSearch}
            value={search.route}
            name="route"
            placeholder="Search by route by area"
            style={{ fontSize: 13 }}
          />

          <View
            style={{
              width: "100%",
              flexDirection: "row",
              gap: 5,
              marginBottom: 5,
            }}
          >
            <TouchableOpacity
              style={{
                marginTop: 10,
                borderColor: "#d1d5db",
                borderWidth: 1,
                padding: 10,
                borderRadius: 5,
                width: "49%",
              }}
              onPress={() => setShow(true)}
            >
              <ThemeText type="h7" color="lgray">
                {date.toDateString()}
              </ThemeText>
            </TouchableOpacity>
            {show && (
              <DateTimePicker
                value={date}
                mode="date"
                display="default"
                onChange={onChange}
              />
            )}

            <TouchableOpacity
              style={styles.dropdown}
              onPress={() =>
                setOpenDropdown(openDropdown === "status" ? "" : "status")
              }
            >
              <ThemeText type="h7" color="lgray" fontStyle="regular">
                {dropdownValue.status || "All Status"}
              </ThemeText>
              <Octicons name="chevron-down" size={15} color="#4b5563" />
            </TouchableOpacity>

            {openDropdown === "status" && (
              <View style={[styles.dropdownList, { right: 0 }]}>
                {status.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleSetSelect("status", item)}
                    style={styles.dropdownItem}
                  >
                    <ThemeText type="h7" color="dgray" fontStyle="regular">
                      {item}
                    </ThemeText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          style={styles.container}
          contentContainerStyle={{ padding: 1, paddingBottom: 10 }}
        >
          {data.length > 0 && data?.filter((item: any) => {
              const matchesRoute =
                search.route === "" ||
                item.route?.toLowerCase().includes(search.route.toLowerCase());

              const matchesStatus =
                search.status === "" ||
                search.status === "All Status" ||
                item.status === search.status;

              const matchesDate =
                search.date === "" ||
                dateFormatter(item.created_at) === search.date;

              return matchesRoute && matchesStatus && matchesDate;
            })
            .map((item: any, index: number) => (
              <RouteHistoryCard key={index} data={item} />
            ))}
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
  dropdown: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "49%",
  },
  dropdownList: {
    marginTop: 55,
    borderColor: "#d1d5db",
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "#fff",
    position: "absolute",
    width: "49%",
    zIndex: 1,
  },
  dropdownItem: {
    padding: 10,
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    marginBottom: 5,
  },
});
