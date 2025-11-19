import ThemeText from "@/components/ThemeText";

import { StyleSheet, TouchableOpacity, View } from "react-native";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import AntDesign from "@expo/vector-icons/AntDesign";

export default function ReportCard({ data }: { data: any }) {
  const dateFormatter = (date: any) => {
    const options: any = { day: "numeric", month: "long", year: "numeric" };
    return new Date(date).toLocaleDateString("en-US", options);
  };
  const determineIcon = (incidentType: string) => {
    switch (incidentType) {
      case "Overflowing Garbage":
        return <SimpleLineIcons name="trash" size={17} color="#4b5563" />;
      case "Illegal Dumping":
        return <FontAwesome5 name="dumpster-fire" size={17} color="#4b5563" />;
      case "Missed Collection":
        return <SimpleLineIcons name="trash" size={17} color="#4b5563" />;
      case "Damaged Waste Bin":
        return <SimpleLineIcons name="trash" size={17} color="#4b5563" />;
      case "Blocked Access Route":
        return <FontAwesome6 name="route" size={17} color="#4b5563" />;
      case "Hazardous Waste":
        return <FontAwesome5 name="biohazard" size={17} color="#4b5563" />;
      case "Other":
        return <AntDesign name="inbox" size={17} color="#4b5563" />;
      default:
        return <SimpleLineIcons name="trash" size={17} color="#4b5563" />;
    }
  };

  const determineStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "#0f9d57";
      case "Pending":
        return "#ea580c";
      case "Under Review":
        return "#1c4fd4";
      default:
        return "#4b5563";
    }
  };

  return (
    <View style={styles.container}>
      <ThemeText
        type="h8"
        color="white"
        fontStyle="regular"
        style={[
          styles.status,
          { backgroundColor: determineStatusColor(data.status) },
        ]}
      >
        {data.status}
      </ThemeText>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <View style={styles.icon}>{determineIcon(data.incidentType)}</View>

        <View>
          <ThemeText type="h6" color="dgray" fontStyle="medium">
            {data?.incident_type}
          </ThemeText>

          <ThemeText type="h8" color="lgray" fontStyle="regular">
            {data?.coord.latitude}, {data?.coord.longitude}
          </ThemeText>

          <ThemeText type="h8" color="lgray" fontStyle="regular">
            {data?.contact}
          </ThemeText>
          <ThemeText type="h8" color="lgray" fontStyle="regular">
            {data?.barangay}
          </ThemeText>

          <View>
            <ThemeText type="h8" color="lgray" fontStyle="regular">
              {data.description}
            </ThemeText>
            <ThemeText type="h8" color="lgray" fontStyle="regular">
              {dateFormatter(data.created_at)} - {data.reporter}
            </ThemeText>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderColor: "#d1d5db",
    borderWidth: 1,
    borderRadius: 5,
    marginTop: 10,
    flex: 1,
    justifyContent: "flex-start",
    alignContent: "flex-start",
    textAlign: "left",
    padding: 10,
    paddingBottom: 12,
    position: "relative",
  },
  icon: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
  },
  status: {
    position: "absolute",
    top: 10,
    right: 10,
    padding: 5,
    borderRadius: 100,
    paddingHorizontal: 10,
    textAlign: "center",
    color: "#f9fafb",
  },
});
