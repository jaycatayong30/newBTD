import ThemeView from "@/components/ThemeView";
import ThemeText from "@/components/ThemeText";
import ThemeInput from "@/components/ThemeInput";
import Octicons from "@expo/vector-icons/Octicons";
import ReportCard from "@/components/ui/atom/ReportCard";
import { ScrollView, View, StyleSheet, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import supabase from "@/hooks/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function ReportsScreen() {
  const [openDropdown, setOpenDropdown] = useState("");
  const [dropdownValue, setDropdownValue] = useState({
    incidentType: "",
    status: "",
  });

  const [search, setSearch] = useState({
    search: "",
  });

  const [reports, setReports] = useState<any>([]);

  useEffect(() => {
    const GET = async () => {
      const name = await AsyncStorage.getItem("name");
      const { data, error } = await supabase
        .from("reports")
        .select(
          "created_at,coord,status,incident_type,reporter,contact,barangay,severity_lvl,description"
        )
        .eq("reporter", name)
         .order("created_at", { ascending: false })

      if (error) {
        console.log(error);
      }

      setReports(data);
    };

    GET();
  }, []);

  const incidentTypes = [
    "Overflowing Garbage",
    "Illegal Dumping",
    "Missed Collection",
    "Damaged Waste Bin",
    "Blocked Access Route",
    "Hazardous Waste",
    "Other",
  ];

  const handleSetSelect = (name: string, value: string) => {
    setOpenDropdown("");
    setDropdownValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const status = ["All Status", "Completed", "Under Review", "Pending"];

  return (
    <ThemeView style={{ flex: 1, paddingBottom: 20 }}>
      <ThemeText
        type="h2"
        color="dgray"
        fontStyle="medium"
        style={{ textAlign: "left", width: "100%" }}
      >
        Activity History
      </ThemeText>
      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="medium"
        style={{ textAlign: "left", width: "100%" }}
      >
        View and manage your field activity history and reports.
      </ThemeText>
      <View style={{ width: "100%" }}>
        <ThemeInput
          placeholder="Search by location or details"
          style={{ fontSize: 13 }}
          onChangeValue={setSearch}
          name="search"
          value={search.search}
        />

        <View style={{ width: "100%", flexDirection: "row", gap: 5 }}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() =>
              setOpenDropdown(
                openDropdown === "incidentType" ? "" : "incidentType"
              )
            }
          >
            <ThemeText type="h7" color="lgray" fontStyle="regular">
              {dropdownValue.incidentType || "Incident Type"}
            </ThemeText>
            <Octicons name="chevron-down" size={15} color="#4b5563" />
          </TouchableOpacity>

          {openDropdown === "incidentType" && (
            <View style={[styles.dropdownList, { left: 0 }]}>
              {incidentTypes.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSetSelect("incidentType", item)}
                  style={styles.dropdownItem}
                >
                  <ThemeText type="h7" color="dgray" fontStyle="regular">
                    {item}
                  </ThemeText>
                </TouchableOpacity>
              ))}
            </View>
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
     
      <ScrollView style={{ width: "100%", marginTop: 5, height: "100%" }}>
        {reports
          ?.filter((item: any) => {
            
            const matchesSearch =
              item.description
                ?.toLowerCase()
                .includes(search.search.toLowerCase()) ||
              item.barangay
                ?.toLowerCase()
                .includes(search.search.toLowerCase());

         
            const matchesType =
              !dropdownValue.incidentType ||
              item.incident_type === dropdownValue.incidentType;

            
            const matchesStatus =
              !dropdownValue.status ||
              dropdownValue.status === "All Status" ||
              item.status === dropdownValue.status;

            return matchesSearch && matchesType && matchesStatus;
          })
          .map((item: any, index: number) => (
            <ReportCard key={index} data={item} />
          ))}
      </ScrollView>
    </ThemeView>
  );
}

const styles = StyleSheet.create({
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
