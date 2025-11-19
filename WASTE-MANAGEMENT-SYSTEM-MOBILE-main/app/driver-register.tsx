import { router } from "expo-router";
import ThemeText from "../components/ThemeText";
import ThemeView from "../components/ThemeView";
import ThemeInput from "@/components/ThemeInput";
import ThemeButton from "@/components/ThemeButton";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Animated,
  View,
  TouchableOpacity,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
export default function DriverRegister() {


  const imageScale = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
 
  const generateCode = () => {
      const characters = "0123456789";
      let code = "";
      for (let i = 0; i < 6; i++) {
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
    position: "driver",
    name  : "",
    isPending : true,
    email : "",
    employee_id : "",
    phone : ""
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
  


  const roleType = data.role;

  const handleDetermineRole = async () => {
    if (!roleType) {
      return Alert.alert("Please select a role");
    }
    await AsyncStorage.setItem("role", data.role);
    router.push("/(tabs)");
  };

 

  return (
    <ThemeView>
      <Animated.View
        style={[
          styles.logo,
          { backgroundColor: "#ea580c" },
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      >
       <MaterialCommunityIcons name="dump-truck" size={80} color="white" />
      </Animated.View>

      <Animated.View style={{ opacity: textOpacity, width: "100%" }}>
        <ThemeText type="h2" color="dgray" fontStyle="semi" style={styles.text}>
          Driver Registration
        </ThemeText>
        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={styles.text}
        >
         Sign up to access your route assignments and collection schedules
        </ThemeText>

         <View>

          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 15 }}
          >
            Full Name
          </ThemeText>

          <ThemeInput isPassword={false} placeholder="Enter your full name"></ThemeInput>


           <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 15 }}
          >
            License Number
          </ThemeText>

          <ThemeInput isPassword={false} placeholder="Enter your license number"></ThemeInput>
 
 
          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 15 }}
          >
            Contact Number
          </ThemeText>

          <ThemeInput isPassword={false} placeholder="Enter your contact number"></ThemeInput>

        

           
        </View>

        <ThemeButton
          type="h5"
          color={"orange"}
          textColor="white"
          fontStyle="medium"
          onPress={() => handleDetermineRole()}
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
              color={"orange"}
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
              color={"orange"}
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
