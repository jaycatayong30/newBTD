import { View, ScrollView, StyleSheet, Text } from "react-native";
import ThemeText from "@/components/ThemeText";
import ThemeView from "@/components/ThemeView";
import NotificationCard from "@/components/cards/NotificationCard";

export default function Notification() {
  return (
    <ThemeView style={{ flex: 1, paddingBottom: 20, height: "100%" }}>
      <View
        style={{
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
           Notification
          </ThemeText>
          <ThemeText
            type="h7"
            color="lgray"
            fontStyle="medium"
            style={{ textAlign: "left", width: "100%" }}
          >
            View notifications and alerts from Admins
          </ThemeText>
        </View>
        
      </View>

      <View style={{ width: "100%", marginTop: 5, height: "95%" }}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ padding: 1, paddingBottom: 10 }}>
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
          <NotificationCard />
        </ScrollView>
      </View>
    </ThemeView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    fontFamily: "regular",
    width: "100%",
    flex: 1,
  },
});
