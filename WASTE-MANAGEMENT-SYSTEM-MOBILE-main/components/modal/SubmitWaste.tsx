import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import * as ImagePicker from "expo-image-picker";
import ThemeButton from "@/components/ThemeButton";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import ThemeText from "../ThemeText";
import { useEffect, useState } from "react";
import Octicons from "@expo/vector-icons/Octicons";
import { routesAtom, submitAtom, useAtom, useSetAtom } from "@/hooks/atoms";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
import { useGetLocation } from "@/hooks/useGetLocation";
import { useAlert } from "@/utils/general";
import { router } from "expo-router";

export default function SubmitWaste() {
  const barangays_pinpoint = [
    { name: "Barangay Bagong Silang", coords: [121.0465, 14.5826] },
    { name: "Barangay Addition Hills", coords: [121.0465, 14.5826] },
    { name: "Barangay Barangka Drive", coords: [121.0465, 14.5826] },
    { name: "Barangay Barangka Ibaba", coords: [121.0465, 14.5826] },
    { name: "Barangay Barangka Ilaya", coords: [121.0465, 14.5826] },
    { name: "Barangay Barangka Itaas", coords: [121.0465, 14.5826] },
    { name: "Barangay Buayang Bato", coords: [121.0465, 14.5826] },
    { name: "Barangay Burol", coords: [121.0465, 14.5826] },
    { name: "Barangay Daang Bakal", coords: [121.0465, 14.5826] },
    { name: "Barangay Hagdang Bato Itaas", coords: [121.0465, 14.5826] },
    { name: "Barangay Hagdang Bato Libis", coords: [121.0465, 14.5826] },
    { name: "Barangay Highway Hills", coords: [121.0465, 14.5826] },
    { name: "Barangay Hulo", coords: [121.0465, 14.5826] },
    { name: "Barangay Mabini JRizal", coords: [121.0465, 14.5826] },
    { name: "Barangay Malamig", coords: [121.0465, 14.5826] },
    { name: "Barangay Harapin Ang Bukas", coords: [121.0465, 14.5826] },
    { name: "Barangay Mauway", coords: [121.0465, 14.5826] },
    { name: "Barangay New Zaniga", coords: [121.0465, 14.5826] },
    { name: "Barangay Old Zaniga", coords: [121.0465, 14.5826] },
    { name: "Barangay Pag Asa", coords: [121.0465, 14.5826] },
    { name: "Barangay Plainview", coords: [121.0465, 14.5826] },
    { name: "Barangay Pleasant Hills", coords: [121.0465, 14.5826] },
    { name: "Barangay Poblacion", coords: [121.0465, 14.5826] },
    { name: "Barangay San Jose", coords: [121.0465, 14.5826] },
    { name: "Barangay Vergara", coords: [121.0465, 14.5826] },
    { name: "Barangay Wack Wack Greenhills", coords: [121.0465, 14.5826] },
  ];

  const setClose = useSetAtom(submitAtom);
  const [route] = useAtom(routesAtom);

  const [openDropdown, setOpenDropdown] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");
  const [percentage, setPercentage] = useState(0);
  const [barangay, setBarangay] = useState("");
  const [image, setImage] = useState<any>("");
  const { location, startFetching } = useGetLocation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const GET = async () => {
      await startFetching();
    };
    GET();
  }, []);

  const handleOpenDropdown = (name: string) => {
    setOpenDropdown(openDropdown && activeDropdown === name ? false : true);
    setActiveDropdown(name);
  };

  const handleSelectPercentage = (value: string) => {
    setOpenDropdown(false);
    setPercentage(parseInt(value.replace("%", "")) / 100);
  };

  const handleSelectBarangay = (value: string) => {
    setOpenDropdown(false);
    setBarangay(value);
  };

  const openCamera = async () => {
    await startFetching();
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
    }
  };

  const handleSubmit = async () => {
    const truck_company = await AsyncStorage.getItem("truck_company");

    if (!image) {
      return useAlert("Error", "Upload proof of waste collection");
    }
    if (!percentage) {
      return useAlert("Error", "Please select percentage of waste collected");
    }
    if (!barangay) {
      return useAlert("Error", "Please select barangay");
    }
    if (!location?.coords.latitude || !location?.coords.longitude) {
      return useAlert("Error", "Wait for location to load");
    }

    setIsLoading(false);
    const { data: truck_cap, error: truck_error } = await supabase
      .from("trucks")
      .select("max_capacity")
      .eq("truck_model", route.assigned_truck)
      .limit(1)
      .single();

    if (truck_error) {
       setIsLoading(true);
      return useAlert("Error", truck_error.message);
    }

    const { error } = await supabase.from("waste").insert({
      truck_company: truck_company,
      proof_image: image,
      truck: route.assigned_truck,
      route: route.route,
      finished_time: new Date().toLocaleTimeString(),
      time: route.time,
      driver: route.assigned_driver,
      schedule: route.schedule,
      coord: {
        latitude: location?.coords.latitude,
        longitude: location?.coords.longitude,
      },
      waste_vol: parseInt(truck_cap.max_capacity) * percentage,
      barangay: barangay,
      status: "Under Review",
      start_time: route.time_start,
    });

     if (error) {
        setIsLoading(true);
      return useAlert("Error", error.message);
    }

   const { error: route_error} = await supabase
      .from("routes")
      .update({ collection_status: "Completed" })
      .eq("id", route.id);

       if (route_error) {
          setIsLoading(true);
      return useAlert("Error", route_error.message);
    }

   const { error: notification_error} = await supabase.from("notification").insert({
      title: "Route Completed Notification",
      type: "Route Completed",
      description: `Route ${route.route} has been completed by ${
        route.assigned_driver
      } at ${new Date().toLocaleTimeString()}`,
      reporter: route.assigned_driver,
      status: "Completed",
      isUnread: true,
    });

      
 if (notification_error) {
    setIsLoading(true);
      return useAlert("Error", notification_error.message);
    }

    if (route.emergency_id) {
      await supabase
        .from("reports")
        .update({
          status: "Completed",
        })
        .eq("id", route.emergency_id);
    }

    

    setIsLoading(true);
    useAlert("Success", "Waste successfully submitted");
    setClose(false);
    router.replace("/(tabs)/dashboard");
  };

  return (
    <View style={[style.container, { height: 450 }]}>
      <TouchableOpacity onPress={() => setClose(false)} style={style.close}>
        <FontAwesome6 name="minus" size={30} color="#4b5563" />
      </TouchableOpacity>

      <View>
        <ThemeText type="h5" color="dgray" fontStyle="medium">
          Upload Truck Load
        </ThemeText>

        <ThemeText type="h6" color="lgray" fontStyle="medium">
          This will serve as your proof of collection
        </ThemeText>

        {/* Truck Load Percentage */}
        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={[style.text, { marginTop: 15 }]}
        >
          Select Truck Load Percentage
        </ThemeText>

        <TouchableOpacity
          style={style.dropdown}
          onPress={() => handleOpenDropdown("percentage")}
        >
          <ThemeText type="h6" color="lgray" fontStyle="regular">
            {percentage ? `${percentage * 100}%` : "Select Percentage"}
          </ThemeText>
          <Octicons name="chevron-down" size={19} color="#4b5563" />
        </TouchableOpacity>

        {openDropdown && activeDropdown === "percentage" && (
          <View style={style.dropdownList}>
            {["40%", "50%", "60%", "70%", "80%", "90%", "100%"].map(
              (item, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleSelectPercentage(item)}
                  style={style.dropdownItem}
                >
                  <ThemeText type="h6" color="dgray" fontStyle="regular">
                    {item}
                  </ThemeText>
                </TouchableOpacity>
              )
            )}
          </View>
        )}

        {/* Barangay Dropdown */}
        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={[style.text, { marginTop: 15 }]}
        >
          Select Barangay
        </ThemeText>

        <TouchableOpacity
          style={style.dropdown}
          onPress={() => handleOpenDropdown("barangay")}
        >
          <ThemeText type="h6" color="lgray" fontStyle="regular">
            {barangay || "Select Barangay"}
          </ThemeText>
          <Octicons name="chevron-down" size={19} color="#4b5563" />
        </TouchableOpacity>

        {openDropdown && activeDropdown === "barangay" && (
          <ScrollView style={[style.dropdownList, { maxHeight: 200 }]}>
            {barangays_pinpoint.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => handleSelectBarangay(item.name)}
                style={style.dropdownItem}
              >
                <ThemeText type="h6" color="dgray" fontStyle="regular">
                  {item.name}
                </ThemeText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

     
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

        {image ? (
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
        ) : null}

       
        {isLoading && (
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
  );
}

const style = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
    backgroundColor: "#f9fafb",
    zIndex: 100,
    shadowColor: "#000",
    padding: 18,
    shadowOffset: { width: 0, height: 2 },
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
  dropdownList: {
    marginTop: 3,
    borderColor: "#d1d5db",
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "#f9fafb",
    padding: 5,
  },
  dropdownItem: {
    padding: 5,
    borderRadius: 5,
  },
  text: {
    textAlign: "left",
  },
});
