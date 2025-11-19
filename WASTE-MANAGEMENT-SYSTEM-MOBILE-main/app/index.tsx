import React, { useEffect, useRef, useCallback } from "react";
import ThemeText from "../components/ThemeText";
import ThemeView from "../components/ThemeView";
import { Animated, StyleSheet } from "react-native";
import ThemeButton from "@/components/ThemeButton";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
import { useAlert } from "@/utils/general";

export default function index() {
  const imageScale = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      const getData = async () => {
        try {
          const value = await AsyncStorage.getItem("position");
          const email = await AsyncStorage.getItem("email");

          const { data } = await supabase
            .from("users")
            .select("status,suspend_timestamp")
            .eq("email", email)
            .single();

            console.log("testtt", value,email)

          if (data?.status != "Suspended") {
            if (value == "inspector") {
              console.log("Redirecting inspector to truck list");
              router.replace("/(tabs)/truck-list");
            }

            if (value == "barangay-staff") {
              console.log("Redirecting staff to reports");
              router.replace("/(tabs)");
            }
          }

          const suspendDate = new Date(data?.suspend_timestamp);
          const currentDate = new Date();
          const diffTime = Math.abs(
            currentDate.getTime() - suspendDate.getTime()
          );
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays <= 3 && value == "driver") {
            useAlert(
              "Account Suspended",
              `Your account is suspended. Please contact the administrator. Days remaining: ${
                3 - diffDays
              }`
            );

            return;
          }


          if (diffDays > 3 && value == "driver") {
            const { error } = await supabase
              .from("users")
              .update({ status: "Active", suspend_timestamp: null })
              .eq("email", email);

            if (error) {
              console.log("Error lifting suspension:", error);
            }

            router.replace("/(tabs)/dashboard");
          }
        } catch (e) {
          console.error("Reading role error:", e);
        }
      };

      getData();
    }, [])
  );

  useEffect(() => {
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
  }, []);

  return (
    <ThemeView style={styles.container}>
      <Animated.View
        style={[
          styles.topLeftCircle,
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.topRightCircle,
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.logo,
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      >
        <MaterialCommunityIcons name="dump-truck" size={100} color="white" />
      </Animated.View>

      <Animated.View style={{ opacity: textOpacity, width: "100%" }}>
        <ThemeText
          type="h3"
          fontStyle="medium"
          color="lgray"
          style={styles.title}
        >
          Waste Monitoring System
        </ThemeText>
        <ThemeText type="h6" fontStyle="medium" color="lgray" style={styles.p}>
          Advanced Geo-Tagging System for Efficient Solid Waste Management
        </ThemeText>

        <ThemeButton
          type="h5"
          color="green"
          textColor="white"
          fontStyle="medium"
          onPress={() => router.push("/login")}
          style={{
            paddingBottom: 12,
            marginTop: 20,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          GET STARTED
        </ThemeButton>
      </Animated.View>

      <Animated.View
        style={[
          styles.bottomRightCircle,
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.bottomLeftCircle,
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      />
    </ThemeView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: "cover",
    backgroundColor: "#0f9d57",
    borderRadius: 20,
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
  title: {
    textAlign: "center",
    lineHeight: 35,
  },
  p: {
    textAlign: "center",
    marginTop: 1,
    lineHeight: 20,
  },
  topLeftCircle: {
    position: "absolute",
    top: -120,
    left: -70,
    width: 300,
    height: 300,
    borderRadius: 500,
    backgroundColor: "#0f9d57",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 50,
    shadowOpacity: 1,
    elevation: 20,
    opacity: 0.8,
  },
  topRightCircle: {
    position: "absolute",
    top: -150,
    bottom: 0,
    left: 90,
    width: 300,
    height: 300,
    borderRadius: 500,
    backgroundColor: "#ea580c",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 50,
    shadowOpacity: 1,
    elevation: 20,
    opacity: 0.8,
  },
  bottomRightCircle: {
    position: "absolute",
    top: 600,
    bottom: 0,
    left: 200,
    width: 300,
    height: 300,
    borderRadius: 500,
    backgroundColor: "#0f9d57",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 50,
    shadowOpacity: 1,
    elevation: 20,
    opacity: 0.8,
  },
  bottomLeftCircle: {
    position: "absolute",
    top: 650,
    bottom: 20,
    left: -40,
    width: 300,
    height: 300,
    borderRadius: 500,
    backgroundColor: "#ea580c",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 50,
    shadowOpacity: 1,
    elevation: 20,
    opacity: 0.8,
  },
});
