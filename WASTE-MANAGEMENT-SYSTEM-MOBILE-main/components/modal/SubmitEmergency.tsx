import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import * as ImagePicker from "expo-image-picker";
import ThemeButton from "@/components/ThemeButton";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import ThemeText from "../ThemeText";
import { useEffect, useState } from "react";
import Octicons from "@expo/vector-icons/Octicons";
import { useSetAtom, emergencyAtom } from "@/hooks/atoms";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
import { useGetLocation } from "@/hooks/useGetLocation";
import { useAlert } from "@/utils/general";

import * as TaskManager from "expo-task-manager";
import * as Location from "expo-location";

const BACKGROUND_LOCATION_TASK = "BACKGROUND_LOCATION_TASK2";

TaskManager.defineTask(BACKGROUND_LOCATION_TASK, async ({ data, error }) => {
  if (error) {
    console.error("Background task error:", error);
    return;
  }

  if (data) {
    const { locations } = data as any;
    const location = locations[0];
    if (location) {
      console.log("📍 Background location:", location.coords);

      const name = await AsyncStorage.getItem("name");
      const truck_company = await AsyncStorage.getItem("truck_company");

      const { error } = await supabase
        .from("location_pool")
        .delete()
        .eq("driver", name);

      if (error) {
        console.log(error);
      }

      if (name && truck_company) {
        await supabase.from("location_pool").insert({
          driver: name,
          truck: truck_company,
          coord: {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          },
        });
      }
    }
  }
});

export default function SubmitEmergency() {
  const setEmergency = useSetAtom(emergencyAtom);
  const emergency_type = [
    "Vehicle Breakdown",
    "Traffic Accident",
    "Safety Threat",
    "Medical Emergency",
    "Route Blocked",
    "Equipment Failure",
    "Other",
  ];

  const [openDropdown, setOpenDropdown] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");
  const [status, setStatus] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<any>("");
  const { location, startFetching } = useGetLocation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      const { status: bgStatus } =
        await Location.requestBackgroundPermissionsAsync();

      if (status !== "granted" || bgStatus !== "granted") {
        console.error("Location permissions not granted");
        return;
      }

      const isRegistered = await TaskManager.isTaskRegisteredAsync(
        BACKGROUND_LOCATION_TASK
      );

      if (!isRegistered) {
        await Location.startLocationUpdatesAsync(BACKGROUND_LOCATION_TASK, {
          accuracy: Location.Accuracy.High,
          timeInterval: 1000,
          distanceInterval: 0.01,
          foregroundService: {
            notificationTitle: "Tracking Location",
            notificationBody: "Location is being updated in the background",
          },
        });
      }
    })();
  }, []);

  const handleOpenDropdown = (name: string) => {
    setOpenDropdown(!openDropdown);
    startFetching();
    setActiveDropdown(name);
  };

  useEffect(() => {
    startFetching();
  }, []);

  const handleSelect = (value: string) => {
    setOpenDropdown(false);
    startFetching();
    setStatus(value);
  };

  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      alert("Camera permission is required!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled) {
      setImage(`data:image/jpeg;base64,${result.assets[0].base64}`);
      startFetching();
    }
  };

  const handleSubmit = async () => {
    setIsLoading(false);
    const truck_company = await AsyncStorage.getItem("truck_company");
    const name = await AsyncStorage.getItem("name");

    if (!image) {
       setIsLoading(true);
      return useAlert("Error", "Upload proof of waste collection");
    }
    if (!status) {
       setIsLoading(true);
      return useAlert("Error", "Please select incident status");
    }

    if (!location?.coords.latitude || !location?.coords.longitude) {
      setIsLoading(true);
      return useAlert("Error", "Wait for location to load");
    }

    const { data: truck, error: truckError } = await supabase
      .from("trucks")
      .select("truck_model")
      .eq("assigned_driver", name)
      .single();

    if (truckError) {
      console.error(truckError);
       setIsLoading(true);
      return useAlert("Error", "No assigned truck found for this driver.");
    }

    if (!truck.truck_model) {
       setIsLoading(true);
      return useAlert("Error", "No assigned truck found for this driver.");
    }

    const { data: user }: any = await supabase
      .from("users")
      .select("phone")
      .eq("name", name)
      .single();

    const { error } = await supabase.from("emergency").insert({
      truck_company: truck_company,
      proof_image: image,
      driver: name,
      truck: truck.truck_model,
      contact: user.phone,
      incident: status,
      status: "Pending",
      description: description,
      coord: {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      },
    });

    await supabase.from("notification").insert({
      title: "New Emergency Request",
      type: status,
      description: `A new emergency request has been 
        submitted by ${name} 
        for ${truck.truck_model} truck company ${truck_company}`,
      reporter: name,
      status: "Critical",
      isUnread: true,
    });

    if (error) {
       setIsLoading(true);
      return useAlert("Error", error.message);
    }

    setIsLoading(true);
    useAlert("Success", "Emergency request successfully submitted");
    setEmergency(false);
  };

  const handleOff = async () => {
    setEmergency(false);
    await Location.stopLocationUpdatesAsync(BACKGROUND_LOCATION_TASK);
  };
  return (
    <View style={[style.container, { height: image ? 500 : 420 }]}>
      <TouchableOpacity onPress={handleOff} style={style.close}>
        <FontAwesome6 name="minus" size={30} color="#4b5563" />
      </TouchableOpacity>

      <View>
        <ThemeText
          type="h5"
          color="dgray"
          fontStyle="medium"
          style={{ textAlign: "left", width: "100%" }}
        >
          Submit Emergency
        </ThemeText>
        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={{ textAlign: "left", width: "100%" }}
        >
          Upload emergency proof
        </ThemeText>

        <View>
          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={[style.text, { marginTop: 15 }]}
          >
            Emergency Type
          </ThemeText>
          <TouchableOpacity
            style={style.dropdown}
            onPress={() => handleOpenDropdown("largeText")}
          >
            <ThemeText type="h6" color="lgray" fontStyle="regular">
              {status ? status : "Select Emergency Type"}
            </ThemeText>

            <Octicons name="chevron-down" size={19} color="#4b5563" />
          </TouchableOpacity>

          <View style={{ zIndex: 5 }}>
            {openDropdown && activeDropdown === "largeText" && (
              <View
                style={{
                  marginTop: 3,
                  position: "absolute",
                  width: "100%",
                  zIndex: 5,
                  borderColor: "#d1d5db",
                  borderWidth: 1,
                  borderRadius: 5,

                  backgroundColor: "#f9fafb",
                  padding: 5,
                }}
              >
                {emergency_type.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      handleSelect(item);
                    }}
                    style={{
                      padding: 5,
                      paddingHorizontal: 5,
                      backgroundColor: "#f9fafb",
                      borderRadius: 5,
                    }}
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
              style={[style.text, { marginTop: 15 }]}
            >
              Description
            </ThemeText>

            <TextInput
              style={style.textArea}
              multiline={true}
              onChangeText={(text) => setDescription(text)}
              value={description}
              numberOfLines={4}
              placeholder="Type your message..."
            />

            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={[style.text, { marginTop: 15 }]}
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
                display: image ? "none" : "flex",
              }}
              onPress={openCamera}
            >
              <AntDesign name="camera" size={30} color="#939397" />
              <ThemeText type="h7" color="llgray" fontStyle="semi">
                Capture 1 Image
              </ThemeText>
            </TouchableOpacity>
            <View style={{ flexDirection: "row", marginTop: 10, gap: 10 }}>
              <View style={{ position: "relative" }}>
                <TouchableOpacity
                  style={{ position: "absolute", top: 3, right: 3, zIndex: 1 }}
                  onPress={() => setImage("")}
                >
                  <MaterialIcons
                    name="highlight-remove"
                    size={20}
                    color="white"
                  />
                </TouchableOpacity>
                <Image
                  source={{ uri: image }}
                  style={{ width: 100, height: 100, borderRadius: 5 }}
                />
              </View>
            </View>
          </View>
          {true && (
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
              Submit
            </ThemeButton>
          )}
        </View>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: -0,
    width: "100%",
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
    backgroundColor: "#f9fafb",
    zIndex: 100,
    shadowColor: "#000",
    padding: 18,

    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  close: {
    position: "absolute",
    top: 2,
    alignSelf: "center",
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
  text: {
    textAlign: "left",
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
    height: 80,
    textAlignVertical: "top",
    paddingHorizontal: 12,
  },
});
