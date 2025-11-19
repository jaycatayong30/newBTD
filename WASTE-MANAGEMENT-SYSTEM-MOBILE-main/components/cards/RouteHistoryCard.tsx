import { View, StyleSheet, Text } from "react-native";
import ThemeText from "../ThemeText";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
export default function RouteHistoryCard({data} : any) {
  const status : any = {
    "In Progress": "#ea580c",
    "Completed": "#0f9d57",
    "Pending": "#dc2626",
    "Under Review": "#1c4fd4",
  }

 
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
       {data.route}
        </ThemeText>
        <ThemeText
          type="h8"
          color="white"
          fontStyle="medium"
          style={{
            backgroundColor: status[data?.status],
            borderRadius: 50,
            paddingHorizontal: 5,
            paddingVertical: 1,
          }}
        >
          {data.status}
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
          <Entypo name="time-slot" size={10} color="#888" /> {data.time.start} - {data.time.end}
        </ThemeText>
        <ThemeText type="h8" color="lgray" fontStyle="regular">
          <FontAwesome name="trash" size={10} color="#888" /> {data.waste_vol} kg
        </ThemeText>
      </View>

      <ThemeText type="h8" color="lgray" fontStyle="regular">
        <Entypo name="location" size={10} color="#888" /> {data.coord.longitude}, {data.coord.latitude}
      </ThemeText>

       <ThemeText type="h8" color="lgray" fontStyle="regular">
        <Entypo name="clock" size={10} color="#888" /> {data.start_time}, {data.finished_time}
      </ThemeText>

      {data.inspector && (
        <>
         {/* <View
        style={{
          gap: 2,
          marginTop: 8,
          width: "100%",
          height: 5,
          backgroundColor: "#939397",
          borderRadius: 100,
        }}
      >
        <View
          style={{
            width: `${data.route_completion}%`,
            height: 5,
            backgroundColor: "#0f9d57",
            borderRadius: 100,
          }}
        ></View>
      </View> */}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: '100%',
          marginTop: 5,
        }}
      >
        <ThemeText type="h7" color="dgray" fontStyle="regular">
         
          Supervisor Feedback : {""}
         
          {data.feedback}{" "}
            <Feather name="star" size={10} color="#ea580c" />
           
        </ThemeText>

        <ThemeText type="h8" color="llgray" fontStyle="regular">
          By {data.inspector}
        </ThemeText>
      </View>

      <ThemeText type="h8" color="llgray" fontStyle="regular">
         {data.description}
      </ThemeText>
        </>
      )}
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
  },
});
