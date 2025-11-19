import ThemeView from "@/components/ThemeView";
import ThemeText from "@/components/ThemeText";
import Octicons from "@expo/vector-icons/Octicons";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import ThemeButton from "@/components/ThemeButton";
import WorkDetails from "@/components/form/WorkDetails";
import Security from "@/components/form/Security";
export default function SettingsScreen() {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");
  const [data, setData] = useState({
    language: "",
    theme: "",
    largeText: false,
    enableNotification: true,
    enableSoundAlert: false,
  });

 
  const [currentTab, setCurrentTab] = useState(0);

 

  const handleDetermineTab = (index: number) => {
    setCurrentTab(index);
  };

  const handleOpenDropdown = (name: string) => {
    setOpenDropdown(!openDropdown);
    setActiveDropdown(name);
  };

  const handleSelect = (value: string | boolean) => {
    setOpenDropdown(false);
    setData((prev) => ({
      ...prev,
      [activeDropdown]: value,
    }));
  };

  return (
    <ThemeView style={{ flex: 1, paddingBottom: 20 }}>
      <ThemeText
        type="h2"
        color="dgray"
        fontStyle="medium"
        style={{ textAlign: "left", width: "100%" }}
      >
        Settings
      </ThemeText>
      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="medium"
        style={{ textAlign: "left", width: "100%" }}
      >
        Manage your preferences and system settings
      </ThemeText>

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
            Settings
          </ThemeText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            handleDetermineTab(1);
          }}
          style={styles.button}
        >
          <ThemeText type="h8" color="dgray" fontStyle="regular">
            Work Details
          </ThemeText>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            handleDetermineTab(2);
          }}
          style={styles.button}
        >
          <ThemeText type="h8" color="dgray" fontStyle="regular">
            Security
          </ThemeText>
        </TouchableOpacity>
      </View>
      {currentTab == 0 && (
        <ScrollView
          contentContainerStyle={{ padding: 5 }}
          style={{ flex: 1, width: "100%", height: "100%" }}
        >
          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 15 }}
          >
            Large Text
          </ThemeText>

          <ThemeText
            type="h7"
            color="lgray"
            fontStyle="regular"
            style={{ marginTop: 1 }}
          >
            Use larger font sizes throughout the app
          </ThemeText>

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => handleOpenDropdown("largeText")}
          >
            <ThemeText type="h6" color="lgray" fontStyle="regular">
              {data.largeText ? "ON" : "OFF"}
            </ThemeText>

            <Octicons name="chevron-down" size={19} color="#4b5563" />
          </TouchableOpacity>

          <View>
            {openDropdown && activeDropdown === "largeText" && (
              <View
                style={{
                  marginTop: 10,
                  position: "absolute",
                  width: "100%",
                  zIndex: 1,
                  borderColor: "#d1d5db",
                  borderWidth: 1,
                  borderRadius: 5,
                }}
              >
                {["ON", "OFF"].map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      handleSelect(item);
                    }}
                    style={{
                      padding: 10,
                      backgroundColor: "#f9fafb",
                      borderRadius: 5,
                      marginBottom: 5,
                    }}
                  >
                    <ThemeText type="h6" color="dgray" fontStyle="regular">
                      {item}
                    </ThemeText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 15 }}
          >
            Receive Notification
          </ThemeText>

          <ThemeText
            type="h7"
            color="lgray"
            fontStyle="regular"
            style={{ marginTop: 1 }}
          >
            Receive all reports notifications
          </ThemeText>

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => handleOpenDropdown("enableNotification")}
          >
            <ThemeText type="h6" color="lgray" fontStyle="regular">
              {data.enableNotification ? "ON" : "OFF"}
            </ThemeText>

            <Octicons name="chevron-down" size={19} color="#4b5563" />
          </TouchableOpacity>

          <View>
            {openDropdown && activeDropdown === "enableNotification" && (
              <View
                style={{
                  marginTop: 10,
                  position: "absolute",
                  width: "100%",
                  zIndex: 1,
                  borderColor: "#d1d5db",
                  borderWidth: 1,
                  borderRadius: 5,
                }}
              >
                {["ON", "OFF"].map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      handleSelect(item);
                    }}
                    style={{
                      padding: 10,
                      backgroundColor: "#f9fafb",
                      borderRadius: 5,
                      marginBottom: 5,
                    }}
                  >
                    <ThemeText type="h6" color="dgray" fontStyle="regular">
                      {item}
                    </ThemeText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 15 }}
          >
            Sound Alert
          </ThemeText>

          <ThemeText
            type="h7"
            color="lgray"
            fontStyle="regular"
            style={{ marginTop: 1 }}
          >
            Play sound for important notifications
          </ThemeText>

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => handleOpenDropdown("soundAlert")}
          >
            <ThemeText type="h6" color="lgray" fontStyle="regular">
              {data.enableSoundAlert ? "ON" : "OFF"}
            </ThemeText>

            <Octicons name="chevron-down" size={19} color="#4b5563" />
          </TouchableOpacity>

          <View>
            {openDropdown && activeDropdown === "soundAlert" && (
              <View
                style={{
                  marginTop: 10,
                  position: "absolute",
                  width: "100%",
                  zIndex: 1,
                  borderColor: "#d1d5db",
                  borderWidth: 1,
                  borderRadius: 5,
                }}
              >
                {["ON", "OFF"].map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      handleSelect(item);
                    }}
                    style={{
                      padding: 10,
                      backgroundColor: "#f9fafb",
                      borderRadius: 5,
                      marginBottom: 5,
                    }}
                  >
                    <ThemeText type="h6" color="dgray" fontStyle="regular">
                      {item}
                    </ThemeText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <ThemeButton
            type="h6"
            color="green"
            textColor="white"
            fontStyle="medium"
            onPress={() => console.log("test")}
            style={{
              paddingBottom: 12,
              marginTop: 20,
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Save All Settings
          </ThemeButton>
        </ScrollView>
      )}

      <View
        style={{
          flex: currentTab == 1 || currentTab == 2 ? 1 : 0,
          width: "100%",
          marginTop: 20,
        }}
      >
        {currentTab === 1 && <WorkDetails />}
        {currentTab === 2 && <Security />}
      </View>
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
