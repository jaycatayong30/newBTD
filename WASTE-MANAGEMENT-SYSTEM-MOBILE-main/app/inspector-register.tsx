import { router } from "expo-router";
import ThemeText from "../components/ThemeText";
import ThemeView from "../components/ThemeView";
import ThemeInput from "@/components/ThemeInput";
import ThemeButton from "@/components/ThemeButton";
import Octicons from "@expo/vector-icons/Octicons";
import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Animated,
  View,
  TouchableOpacity,
  Alert,
} from "react-native";

import supabase from "@/hooks/supabase";
import { RegisterService } from "@/service/POST";
import { useAlert } from "@/utils/general";
export default function InspectorRegister() {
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

   useEffect(() => {
  const GET = async () => {
    const { data: driver }: any = await supabase.from("users").select("employee_id");

    if (!driver || driver.length === 0) {
      setData((prevData: any) => ({ ...prevData, employee_id: "INS-1" }));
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

    setData((prevData: any) => ({ ...prevData, employee_id: `INS-${newId}` }));
  };

  GET();

  return () => {
    console.log("Cleaning up driver");
  };
}, []);


  const [data, setData] = useState<any>({
    password: generateCode(),
    role: "normal",
    position: "inspector",
    name: "",
    isPending: true,
    email: "",
    employee_id: "",
    phone: "",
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

  const handleRegister = async () => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!data.name || !data.email || !data.phone) {
      useAlert("Error", "All fields are required.");
      return;
    }

    if (!regex.test(data.email)) {
      useAlert("Error", "Invalid email format.");
      return;
    }

    if (data.phone.length < 11) {
      useAlert("Error", "Phone number must be 11 digits.");
      return;
    }
 

    const res = await RegisterService(data);

    if (res.status.includes("already exists")) {
      useAlert("Error", "User already exists.");
      return;
    }

    useAlert("Notice", res.status);

    

    if (res.status.includes("successfully")) {
      router.replace("/login");
      return;
    }
  };

  return (
    <ThemeView>
      <Animated.View
        style={[
          styles.logo,
          { backgroundColor: "#1c4fd4" },
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      >
        <Octicons name="check-circle-fill" size={70} color="white" />
      </Animated.View>

      <Animated.View style={{ opacity: textOpacity, width: "100%" }}>
        <ThemeText type="h2" color="dgray" fontStyle="semi" style={styles.text}>
          Inspector Registration
        </ThemeText>
        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={styles.text}
        >
          Sign up to access your inspection assignments and reports
        </ThemeText>
        <View>
          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 8 }}
          >
            Full Name
          </ThemeText>

          <ThemeInput
            name="name"
            onChangeValue={setData}
            isPassword={false}
            placeholder="Enter your full name"
          ></ThemeInput>
          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 8 }}
          >
            Email
          </ThemeText>

          <ThemeInput
            name="email"
            onChangeValue={setData}
            isPassword={false}
            placeholder="Enter your email"
          ></ThemeInput>

          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 8 }}
          >
            Contact Number
          </ThemeText>

          <ThemeInput
            name="phone"
            onChangeValue={setData}
            isNumeric={true}
            isPassword={false}
            placeholder="Enter your contact number"
          ></ThemeInput>
        </View>

        <ThemeButton
          type="h5"
          color={"blue"}
          textColor="white"
          fontStyle="medium"
          onPress={() => handleRegister()}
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

        <View style={{ marginTop: 5, justifyContent: "center" }}>
          <TouchableOpacity
            onPress={() =>
              router.push({ pathname: "/login", params: { id: data.id } })
            }
          >
            <ThemeText
              type="h6"
              color={"blue"}
              fontStyle="regular"
              style={{ marginTop: 5, textAlign: "center" }}
            >
              Have an account?
            </ThemeText>
          </TouchableOpacity>

          <TouchableOpacity style={{ marginTop: 30, alignItems: "center" }}>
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
              color={"blue"}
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
