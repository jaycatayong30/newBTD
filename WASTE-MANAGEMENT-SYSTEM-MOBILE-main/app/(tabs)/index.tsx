import ThemeText from "@/components/ThemeText";
import ThemeView from "@/components/ThemeView";
import Octicons from "@expo/vector-icons/Octicons";
import AntDesign from "@expo/vector-icons/AntDesign";
import ThemeButton from "@/components/ThemeButton";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useGetLocation } from "@/hooks/useGetLocation";
import {
  StyleSheet,
  ScrollView,
  View,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { useAlert } from "@/utils/general";
import supabase from "@/hooks/supabase";

export default function HomeScreen() {
  const [openDropdown, setOpenDropdown] = useState("");
  const { location, startFetching } = useGetLocation();

  const barangays_pinpoint = [
    {
      name: "Barangay Bagong Silang",
      coords: [121.0465, 14.5826],
      population: 4939,
    },
    {
      name: "Barangay Addition Hills",
      coords: [121.0465, 14.5826],
      population: 108896,
    },
    {
      name: "Barangay Barangka Drive",
      coords: [121.0465, 14.5826],
      population: 15474,
    },
    {
      name: "Barangay Barangka Ibaba",
      coords: [121.0465, 14.5826],
      population: 9040,
    },
    {
      name: "Barangay Barangka Ilaya",
      coords: [121.0465, 14.5826],
      population: 22334,
    },
    {
      name: "Barangay Barangka Itaas",
      coords: [121.0465, 14.5826],
      population: 11242,
    },
    {
      name: "Barangay Buayang Bato",
      coords: [121.0465, 14.5826],
      population: 2913,
    },
    { name: "Barangay Burol", coords: [121.0465, 14.5826], population: 2650 },
    {
      name: "Barangay Daang Bakal",
      coords: [121.0465, 14.5826],
      population: 4529,
    },
    {
      name: "Barangay Hagdang Bato Itaas",
      coords: [121.0465, 14.5826],
      population: 10267,
    },  
    {
      name: "Barangay Hagdang Bato Libis",
      coords: [121.0465, 14.5826],
      population: 6715,
    },  
    {
      name: "Barangay Highway Hills",
      coords: [121.0465, 14.5826],
      population: 43267,
    },
    { name: "Barangay Hulo", coords: [121.0465, 14.5826], population: 31335 },
    {
      name: "Barangay Mabini JRizal",
      coords: [121.0465, 14.5826],
      population: 7882,
    },
    {
      name: "Barangay Malamig",
      coords: [121.0465, 14.5826],
      population: 12054,
    },
    {
      name: "Barangay Harapin Ang Bukas",
      coords: [121.0465, 14.5826],
      population: 4244,
    },
    { name: "Barangay Mauway", coords: [121.0465, 14.5826], population: 25800 },
    {
      name: "Barangay New Zaniga",
      coords: [121.0465, 14.5826],
      population: 8444,
    },
    {
      name: "Barangay Old Zaniga",
      coords: [121.0465, 14.5826],
      population: 6636,
    },
    { name: "Barangay Pag Asa", coords: [121.0465, 14.5826], population: 4195 },
    {
      name: "Barangay Plainview",
      coords: [121.0465, 14.5826],
      population: 29378,
    },
    {
      name: "Barangay Pleasant Hills",
      coords: [121.0465, 14.5826],
      population: 6003,
    },
    {
      name: "Barangay Poblacion",
      coords: [121.0465, 14.5826],
      population: 16333,
    },
    {
      name: "Barangay San Jose",
      coords: [121.0465, 14.5826],
      population: 8483,
    },
    { name: "Barangay Vergara", coords: [121.0465, 14.5826], population: 4357 },
    {
      name: "Barangay Wack Wack Greenhills",
      coords: [121.0465, 14.5826],
      population: 10678,
    },
  ];

  useEffect(() => {
    startFetching();
  }, []);

  const [form, setForm] = useState<any>({
    incidentType: "",
    description: "",
    severityLevel: "",
    image: "",
    barangay: "",
    status: "Pending",
    staffName: "",
  });

  useFocusEffect(
    useCallback(() => {
      const getData = async () => {
        try {
          const value = await AsyncStorage.getItem("position");
          if (value === "driver") {
            console.log("Redirecting driver to dashboard");
            router.replace("/(tabs)/dashboard");
          }

          if (value === "inspector") {
            console.log("Redirecting inspector to truck list");
            router.replace("/(tabs)/truck-list");
          }

          if (value === "barangay-staff") {
            console.log("Redirecting staff to reports");
            router.replace("/(tabs)");
          }
        } catch (e) {
          console.error("Reading role error:", e);
        }
      };

      getData();
    }, [])
  );

  const incidentTypes = [
    "Overflowing Garbage",
    "Illegal Dumping",
    "Missed Collection",
    "Damaged Waste Bin",
    "Blocked Access Route",
    "Hazardous Waste",
    "Other",
  ];

  const severityLevels = [
    "Low - Minor issue",
    "Medium - Moderate concern",
    "High - Urgent attention needed",
    "Critical - Immediate action required",
  ];

  const handleSetSelect = (name: string, value: string) => {
    setOpenDropdown("");
    setForm((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,

      quality: 1,
      selectionLimit: 1,
      base64: true,
    });

    if (!result.canceled) {
      setForm((prevForm: any) => {
        return {
          ...prevForm,
          image: `data:image/jpeg;base64,${result.assets[0].base64}`,
        };
      });
    }
  };

  const handleRemoveImage = () => {
    setForm((prevForm: any) => {
      return {
        ...prevForm,
        image: "",
      };
    });
  };

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    const name = await AsyncStorage.getItem("name");

    const { data: user } = await supabase
      .from("users")
      .select("phone")
      .eq("name", name)
      .single();
    if (
      !form.incidentType ||
      !form.description ||
      !form.severityLevel ||
      !form.barangay ||
      !form.image
    ) {
      return useAlert("Error", "Please fill all required fields");
    }

    if (!location?.coords.latitude || !location?.coords.longitude) {
      return useAlert("Error", "Wait for location to load");
    }

    setIsLoading(true);

    const fetchAddress = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${location?.coords.latitude}&lon=${location?.coords.longitude}`,
      {
        method: "GET",
        headers: {
          "User-Agent": "MyApp/1.0 (mandaluyongcemd@gmail.com)",
        },
      }
    );

    const address = await fetchAddress.json();

    if (!address.display_name.includes("Mandaluyong")) {
      return useAlert("Error", "Your current location is out of Mandaluyong");
    }

    const { data, error } = await supabase.from("reports").insert({
      incident_type: form.incidentType,
      description: form.description,
      severity_lvl: form.severityLevel,
      coord: {
        latitude: location?.coords.latitude,
        longitude: location?.coords.longitude,
      },
      proof_image: form.image,
      barangay: form.barangay,
      status: form.status,
      reporter: name,
      contact: user?.phone,
    });

    const { error: notificationError } = await supabase
      .from("notification")
      .insert({
        reporter: name,
        status: form.severityLevel,
        type: "Incident",
        title: "New Report Incident",
        description: `Report submitted by ${name} at
       ${new Date().toLocaleTimeString()} ${form.incidentType}
       ${form.severityLevel} at ${form.barangay}, location
        ${location?.coords.latitude}, ${location?.coords.longitude}
        ${form.description}, ${form.severityLevel}`,
        isUnread: true,
      });

    if (error) {
      useAlert("Error", error.message);
    } else {
      useAlert("Success", "Report submitted successfully");
      setForm({
        incidentType: "",
        description: "",
        severityLevel: "",
        image: "",
        barangay: "",
        status: "Pending",
        staffName: "",
      });
    }
    setIsLoading(false);
  };

  return (
    <ThemeView style={{ flex: 1, paddingBottom: 20 }}>
      <ThemeText
        type="h2"
        color="dgray"
        fontStyle="medium"
        style={{ textAlign: "left", width: "100%" }}
      >
        Incident Report Form
      </ThemeText>
      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="medium"
        style={{ textAlign: "left", width: "100%" }}
      >
        Fill out all required fields and capture location
      </ThemeText>

      <ScrollView
        style={{ width: "100%", marginTop: 15 }}
        contentContainerStyle={{ padding: 5 }}
      >
        <ThemeText type="h6" color="dgray" fontStyle="semi" style={styles.text}>
          Incident Type *
        </ThemeText>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() =>
            setOpenDropdown(
              openDropdown === "incidentType" ? "" : "incidentType"
            )
          }
        >
          <ThemeText type="h6" color="lgray" fontStyle="regular">
            {form.incidentType || "Select Incident Type"}
          </ThemeText>
          <Octicons name="chevron-down" size={19} color="#4b5563" />
        </TouchableOpacity>
        {openDropdown === "incidentType" && (
          <View style={styles.dropdownList}>
            {incidentTypes.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleSetSelect("incidentType", item)}
                style={styles.dropdownItem}
              >
                <ThemeText type="h6" color="dgray" fontStyle="regular">
                  {item}
                </ThemeText>
              </TouchableOpacity>
            ))}
          </View>
        )}
        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={[styles.text, { marginTop: 15 }]}
        >
          Description *
        </ThemeText>

        <TextInput
          style={styles.textArea}
          multiline={true}
          onChangeText={(text) =>
            setForm((prev: any) => ({ ...prev, description: text }))
          }
          value={form.description}
          numberOfLines={2}
          placeholder="Type your message..."
        />

        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={[styles.text, { marginTop: 15 }]}
        >
          Severity Level *
        </ThemeText>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() =>
            setOpenDropdown(
              openDropdown === "severityLevel" ? "" : "severityLevel"
            )
          }
        >
          <ThemeText type="h6" color="lgray" fontStyle="regular">
            {form.severityLevel || "Select severity"}
          </ThemeText>
          <Octicons name="chevron-down" size={19} color="#4b5563" />
        </TouchableOpacity>
        {openDropdown === "severityLevel" && (
          <View style={styles.dropdownList}>
            {severityLevels.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleSetSelect("severityLevel", item)}
                style={styles.dropdownItem}
              >
                <ThemeText type="h6" color="dgray" fontStyle="regular">
                  {item}
                </ThemeText>
              </TouchableOpacity>
            ))}
          </View>
        )}
        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={[styles.text, { marginTop: 15 }]}
        >
          Barangays *
        </ThemeText>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() =>
            setOpenDropdown(openDropdown === "barangay" ? "" : "barangay")
          }
        >
          <ThemeText type="h6" color="lgray" fontStyle="regular">
            {form.barangay || "Select barangay"}
          </ThemeText>
          <Octicons name="chevron-down" size={19} color="#4b5563" />
        </TouchableOpacity>
        {openDropdown === "barangay" && (
          <View style={[styles.dropdownList]}>
            <View>
              {barangays_pinpoint.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSetSelect("barangay", item.name)}
                  style={styles.dropdownItem}
                >
                  <ThemeText type="h6" color="dgray" fontStyle="regular">
                    {item.name}
                  </ThemeText>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {!form.image && (
          <>
            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={[styles.text, { marginTop: 15 }]}
            >
              Upload Image
            </ThemeText>
            <TouchableOpacity
              style={{
                marginTop: 10,
                padding: 10,
                borderColor: "#d1d5db",
                borderWidth: 2,
                borderStyle: "dashed",
                borderRadius: 5,
                justifyContent: "center",
                alignItems: "center",
              }}
              onPress={pickImage}
            >
              <AntDesign name="camera" size={30} color="#939397" />
              <ThemeText type="h7" color="llgray" fontStyle="semi">
                Max Upload 1 Image
              </ThemeText>
            </TouchableOpacity>
          </>
        )}
        {form.image && (
          <View style={{ flexDirection: "row", marginTop: 10, gap: 10 }}>
            <View style={{ position: "relative" }}>
              <TouchableOpacity
                style={{ position: "absolute", top: 3, right: 3, zIndex: 1 }}
                onPress={() => handleRemoveImage()}
              >
                <MaterialIcons
                  name="highlight-remove"
                  size={20}
                  color="white"
                />
              </TouchableOpacity>
              <Image
                source={{ uri: form.image }}
                style={{ width: 100, height: 100, borderRadius: 5 }}
              />
            </View>
          </View>
        )}

        {!isLoading && (
          <ThemeButton
            type="h6"
            color="green"
            textColor="white"
            fontStyle="medium"
            onPress={() => handleSubmit()}
            style={{
              paddingBottom: 12,
              marginTop: 20,
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Submit Report
          </ThemeButton>
        )}
        <ThemeText
          type="h7"
          color="lgray"
          fontStyle="regular"
          style={[styles.text, { marginTop: 15, textAlign: "center" }]}
        >
          Reports are sent directly to CEMD for immediate action
        </ThemeText>
      </ScrollView>
    </ThemeView>
  );
}

const styles = StyleSheet.create({
  text: {
    textAlign: "left",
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
  },
  dropdownList: {
    marginTop: 10,
    borderColor: "#d1d5db",
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  dropdownItem: {
    padding: 10,
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    marginBottom: 5,
  },
  textArea: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontFamily: "regular",
    width: "100%",
    height: 60,
    textAlignVertical: "top",
    paddingHorizontal: 12,
  },
});
