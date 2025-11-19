import { router } from "expo-router";
import ThemeText from "../components/ThemeText";
import ThemeView from "../components/ThemeView";
import ThemeInput from "@/components/ThemeInput";
import ThemeButton from "@/components/ThemeButton";
import Octicons from "@expo/vector-icons/Octicons";

import { roleDeterminer } from "@/constants/general";
import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Animated,
  View,
  TouchableOpacity,
  Linking,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAlert } from "@/utils/general";
import { LoginService } from "@/service/POST";
import supabase from "@/hooks/supabase";
export default function LoginStaff() {
  const imageScale = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const role = ["Staff", "Driver", "Inspector"];
  const [onSelect, setOnSelect] = useState(false);

  const handleEmailPress = () => {
    Linking.openURL("mailto:mandaluyongcemd@gmail.com");
  };

  const [data, setData] = useState<{
    employee_id: string;
    password: string;
    role: string;
  }>({
    employee_id: "",
    password: "",
    role: "Staff",
  });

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

  const handleRoleSelect = (selectedRole: string) => {
    setOnSelect(false);
    setData((prev) => ({
      ...prev,
      role: selectedRole,
    }));
  };

  const roleType = data.role;

  const { title, subtitle, color, label, placeholder, icon, btnColor } =
    roleDeterminer(roleType);

  const handleLogin = async () => {
    const isEmail = data.employee_id.includes("@");
    const isPhone = data.employee_id.includes("09");
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (isEmail && !regex.test(data.employee_id)) {
      useAlert("Error", "Invalid email format.");
      return;
    }

    if (isPhone && data.employee_id.length != 11) {
      useAlert("Error", "Phone number must be 11 digits.");
      return;
    }

    if (!data.employee_id || !data.password) {
      useAlert("Error", "Please enter your employee ID and password.");
      return;
    }

    if (data.password.length < 8) {
      useAlert("Error", "Password must be at least 8 characters long.");
      return;
    }

    const res = await LoginService({
      email: data.employee_id,
      password: data.password,
    });

    console.log(res);

    const type: any = {
      Staff: "barangay-staff",
      Driver: "driver",
      Inspector: "inspector",
    };

    if (res.status.includes("approved")) {
      useAlert("Error", "Your account is not yet approved");
      return;
    }

    if (res.status.includes("Invalid")) {
      useAlert("Error", res.status);

      return;
    }

    if (res.status.includes("User not found")) {
      useAlert("Error", res.status);
      return;
    }

    if (res.status.includes("successfully")) {
      useAlert("Notice", res.status);
      return;
    }

      if (["admin", "super-admin"].includes(res.data.role)) {
      useAlert("Error", "You cannot login as admin in this app.");
      return;
    }

    if (res.data.position !== type[data.role]) {
      useAlert("Error", "You login as the wrong role.");
      return;
    }

    if (res.data.position.includes("driver")) {
      const { data } = await supabase
        .from("users")
        .select("status,suspend_timestamp")
        .eq("email", res.data.email)
        .single();

      const suspendDate = new Date(data?.suspend_timestamp);
      const currentDate = new Date();
      const diffTime = Math.abs(currentDate.getTime() - suspendDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 3) {
        useAlert(
          "Account Suspended",
          `Your account is suspended. Please contact the administrator. Days remaining: ${
            3 - diffDays
          }`
        );

        return;
      }

      const { error } = await supabase
        .from("users")
        .update({ status: "Active", suspend_timestamp: null })
        .eq("email", res.data.email);

      if (error) {
        console.log("Error lifting suspension:", error);
      }

     
    }

   

    useAlert("Notice", res.status);

    console.log(res.status);

    AsyncStorage.setItem("token", res.token);
    AsyncStorage.setItem("role", res.data.role);
    AsyncStorage.setItem("email", res.data.email);
    AsyncStorage.setItem("name", res.data.name);
    AsyncStorage.setItem("truck_company", res.data.truck_company);
    AsyncStorage.setItem("position", res.data.position);

    const { error } = await supabase
      .from("users")
      .update({ status: "Active", last_active: "" })
      .eq("email", res.data.email);

    if (error) {
      useAlert("Error", error.message);
      return;
    }

    if (res.data.position == "driver") {
      router.push("/(tabs)/dashboard");
      return;
    }

    router.push("/(tabs)");
  };

  const switchRole: any =
    roleType == "Inspector" ? "/inspector-register" : "/staff-register";

  return (
    <ThemeView>
      <Animated.View
        style={[
          styles.logo,
          { backgroundColor: color },
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      >
        {icon}
      </Animated.View>

      <Animated.View style={{ opacity: textOpacity, width: "100%" }}>
        <ThemeText type="h2" color="dgray" fontStyle="semi" style={styles.text}>
          {title}
        </ThemeText>
        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={styles.text}
        >
          {subtitle}
        </ThemeText>

        <View style={{ width: "100%", marginTop: 20 }}>
          <ThemeText type="h6" color="dgray" fontStyle="semi">
            Role
          </ThemeText>

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setOnSelect(!onSelect)}
          >
            <ThemeText type="h6" color="lgray" fontStyle="regular">
              {roleType}
            </ThemeText>

            <Octicons name="chevron-down" size={19} color="#4b5563" />
          </TouchableOpacity>

          <View>
            {onSelect && (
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
                {role.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      handleRoleSelect(item);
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
            {label}
          </ThemeText>

          <ThemeInput
            onChangeValue={setData}
            value={data.employee_id}
            name="employee_id"
            isPassword={false}
            placeholder={placeholder}
          ></ThemeInput>

          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 15 }}
          >
            Password
          </ThemeText>

          <ThemeInput
            isPassword={true}
            onChangeValue={setData}
            name="password"
            value={data.password}
            placeholder="Enter your password"
          />
        </View>

        <ThemeButton
          type="h5"
          color={btnColor}
          textColor="white"
          fontStyle="medium"
          onPress={() => handleLogin()}
          style={{
            paddingBottom: 12,
            marginTop: 20,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Login
        </ThemeButton>

        <View style={{ marginTop: 5, justifyContent: "center" }}>
          <TouchableOpacity onPress={() => router.push("/request-code")}>
            <ThemeText
              type="h6"
              color={btnColor}
              fontStyle="regular"
              style={{ marginTop: 5, textAlign: "center" }}
            >
              Forgot your password?
            </ThemeText>
          </TouchableOpacity>

          {["Inspector", "Staff"].includes(roleType) && (
            <TouchableOpacity onPress={() => router.push(switchRole)}>
              <ThemeText
                type="h6"
                color={btnColor}
                fontStyle="regular"
                style={{ marginTop: 5, textAlign: "center" }}
              >
                Don't have an account? Sign Up
              </ThemeText>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleEmailPress}
            style={{ marginTop: 30, alignItems: "center" }}
          >
            <ThemeText
              type="h7"
              color="dgray"
              fontStyle="regular"
              style={{ marginTop: 5, textAlign: "center" }}
            >
              Need help? Contact your supervisor or
            </ThemeText>
            <ThemeText
              type="h7"
              color={btnColor}
              fontStyle="regular"
              style={{ marginTop: 2, textAlign: "center" }}
            >
              Technical Support
            </ThemeText>
          </TouchableOpacity>
          <ThemeText
            type="h7"
            color="dgray"
            fontStyle="regular"
            style={{ marginTop: 10, textAlign: "center" }}
          >
            © 2025 Mandaluyong City Environment Management Department Barangay
            Staff Portal - Secure Access Required
          </ThemeText>
        </View>
      </Animated.View>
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
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    textAlign: "center",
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
});
