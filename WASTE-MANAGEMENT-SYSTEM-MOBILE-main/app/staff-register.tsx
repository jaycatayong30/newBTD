import { router } from "expo-router";
import ThemeText from "../components/ThemeText";
import ThemeView from "../components/ThemeView";
import ThemeInput from "@/components/ThemeInput";
import ThemeButton from "@/components/ThemeButton";
import Octicons from "@expo/vector-icons/Octicons";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { Platform, ScrollView, Image } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Animated,
  View,
  TouchableOpacity,
} from "react-native";
import supabase from "@/hooks/supabase";
import { RegisterService } from "@/service/POST";
import { useAlert } from "@/utils/general";

export default function StaffRegister() {
  const imageScale = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;

  const generateCode = () => {
    const characters = "0123456789";
    let code = "";
    for (let i = 0; i < 8; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      code += characters.charAt(randomIndex);
    }
    return code;
  };

  const [data, setData] = useState<any>({
    password: generateCode(),
    role: "barangay-staff",
    position: "barangay-staff",
    name: "",
    isPending: true,
    email: "",
    employee_id: "",
    phone: "",
    birthday: "",
    gender: "",
    address: "",
    emergency_no: "",
    emergency_email: "",
    card: "",
  });

  useEffect(() => {
    const GET = async () => {
      const { data: driver }: any = await supabase
        .from("users")
        .select("employee_id");

      if (!driver || driver.length === 0) {
        setData((prevData: any) => ({ ...prevData, employee_id: "BRG-1" }));
        return;
      }

      const sorted = [...driver].sort(
        (a: any, b: any) =>
          parseInt(b.employee_id.split("-")[1]) -
          parseInt(a.employee_id.split("-")[1])
      );

      const lastId = sorted[0].employee_id;
      const lastNumber = parseInt(lastId.split("-")[1]) || 0;
      const newId = lastNumber + 1;

      setData((prevData: any) => ({
        ...prevData,
        employee_id: `BRG-${newId}`,
      }));
    };

    GET();
  }, []);

  useEffect(() => {
    imageScale.setValue(0);
    textOpacity.setValue(0);

    Animated.timing(imageScale, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    });
  }, [data.role]);

  const handleRegister = async () => {
    const regex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (
      !data.name ||
      !data.email ||
      !data.phone ||
      !data.birthday ||
      !data.gender ||
      !data.address ||
      !data.emergency_no ||
      !data.emergency_email ||
      !data.card
    ) {
      useAlert("Error", "All fields are required.");
      return;
    }

    if (!regex.test(data.email) || !regex.test(data.emergency_email)) {
      useAlert("Error", "Invalid email format.");
      return;
    }

    if (data.phone.length < 11 || data.emergency_no.length < 11) {
      useAlert("Error", "Phone number must be 11 digits.");
      return;
    }

    console.log(data);

    const res = await RegisterService(data);

    if (res.status.includes("already exists")) {
      useAlert("Error", "User already exists.");
      return;
    }

    useAlert("Notice", res.status);

    if (res.status.includes("successfully")) {
      router.replace("/login");
    }
  };

  const dateFormatter = (date: any) => {
    const options: any = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date(date).toLocaleDateString("en-US", options);
  };

  const [date, setDate] = useState<Date>(new Date());
  const [show, setShow] = useState<boolean>(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const onChange = (
    event: DateTimePickerEvent,
    selectedDate?: Date | undefined
  ) => {
    setShow(false);
    if (selectedDate) {
      setData((prev: any) => ({
        ...prev,
        birthday: dateFormatter(selectedDate),
      }));
      setDate(selectedDate);
    }
  };

  const genderOptions = ["Male", "Female", "Other"];

  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      useAlert("Permission required", "Camera roll access is needed.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      base64: true,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
      setData((prev: any) => ({ ...prev, card: base64Image }));
    }
  };

  return (
    <ThemeView>
      <ScrollView
        style={{ flex: 1, width: "100%" }}
        contentContainerStyle={{ paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.logo,
            { backgroundColor: "#0f9d57" },
            { transform: [{ scale: imageScale }] },
          ]}
        >
          <Octicons name="check-circle-fill" size={70} color="white" />
        </Animated.View>

        <Animated.View style={{ opacity: textOpacity, width: "100%" }}>
          <ThemeText
            type="h2"
            color="dgray"
            fontStyle="semi"
            style={styles.text}
          >
            Staff Registration
          </ThemeText>

          <ThemeText
            type="h6"
            color="lgray"
            fontStyle="medium"
            style={styles.text}
          >
            Sign up to access waste reporting system
          </ThemeText>

          <ThemeText
            type="h7"
            color="green"
            fontStyle="medium"
            style={styles.text}
          >
            *note scrollable screen
          </ThemeText>

          <View>
            {/* Display selected image above full name */}
            {data.card ? (
              <Image
                source={{ uri: data.card }}
                style={{
                  width: "100%",
                  height: 220,
                  borderRadius: 10,
                  alignSelf: "center",
                  marginBottom: 5,
                  marginTop: 10,
                }}
              />
            ) : null}

            {/* Full Name */}
            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={styles.label}
            >
              Full Name
            </ThemeText>
            <ThemeInput
              name="name"
              onChangeValue={setData}
              isPassword={false}
              placeholder="Enter your full name"
            />

            {/* Other Inputs */}
            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={styles.label}
            >
              Email
            </ThemeText>
            <ThemeInput
              name="email"
              onChangeValue={setData}
              isPassword={false}
              placeholder="Enter your email"
            />

            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={styles.label}
            >
              Contact Number
            </ThemeText>
            <ThemeInput
              name="phone"
              onChangeValue={setData}
              isNumeric={true}
              placeholder="Enter your contact number"
            />

            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={styles.label}
            >
              Address
            </ThemeText>
            <ThemeInput
              name="address"
              onChangeValue={setData}
              placeholder="Enter your address"
            />

            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={styles.label}
            >
              Emergency Contact
            </ThemeText>
            <ThemeInput
              name="emergency_no"
              onChangeValue={setData}
              isNumeric={true}
              placeholder="Enter emergency contact number"
            />

            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={styles.label}
            >
              Emergency Email
            </ThemeText>
            <ThemeInput
              name="emergency_email"
              onChangeValue={setData}
              placeholder="Enter your emergency email"
            />

            {/* Gender Dropdown */}
            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={styles.label}
            >
              Gender
            </ThemeText>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setDropdownVisible(!dropdownVisible)}
            >
              <ThemeText type="h6" color="lgray">
                {data.gender || "Select Gender"}
              </ThemeText>
              <Octicons
                name={dropdownVisible ? "chevron-up" : "chevron-down"}
                size={20}
                color="#6b7280"
              />
            </TouchableOpacity>

            {dropdownVisible && (
              <View style={styles.dropdownMenu}>
                {genderOptions.map((g) => (
                  <TouchableOpacity
                    key={g}
                    onPress={() => {
                      setData((prev: any) => ({ ...prev, gender: g }));
                      setDropdownVisible(false);
                    }}
                  >
                    <ThemeText
                      type="h6"
                      color="dgray"
                      fontStyle="regular"
                      style={{ paddingVertical: 8 }}
                    >
                      {g}
                    </ThemeText>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Birthdate */}
            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={styles.label}
            >
              Birthdate
            </ThemeText>
            <TouchableOpacity
              style={styles.dateBox}
              onPress={() => setShow(true)}
            >
              <ThemeText type="h6" color="lgray">
                {data.birthday || date.toDateString()}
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

            {/* Image Picker Button */}
            <ThemeButton
              type="h5"
              color={"green"}
              textColor="white"
              fontStyle="medium"
              onPress={pickImage}
              style={{
                paddingBottom: 12,
                marginTop: 20,
                width: "100%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
            Upload ID Card
            </ThemeButton>
          </View>

          {/* Register Button */}
          <ThemeButton
            type="h5"
            color={"green"}
            textColor="white"
            fontStyle="medium"
            onPress={handleRegister}
            style={{
              paddingBottom: 12,
              marginTop: 20,
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Register
          </ThemeButton>
        </Animated.View>
      </ScrollView>
    </ThemeView>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 110,
    height: 110,
    resizeMode: "cover",
    borderRadius: 200,
    shadowColor: "#888",
    shadowOpacity: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 10,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    textAlign: "center",
  },
  label: {
    marginTop: 10,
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
  dropdownMenu: {
    backgroundColor: "#fff",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#d1d5db",
    marginTop: 5,
    paddingHorizontal: 10,
  },
  dateBox: {
    marginTop: 10,
    borderColor: "#d1d5db",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },
});
