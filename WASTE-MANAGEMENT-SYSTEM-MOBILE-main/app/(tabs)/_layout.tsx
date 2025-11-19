import { Tabs } from "expo-router";
import React, { useEffect, useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';
export default function TabLayout() {

  const [attributes, setAttributes] = useState<any>({});
 
  
  useEffect(() => {
    const getData = async () => {
      try {
        const value = await AsyncStorage.getItem("position");
        if (value !== null) {
         const attributes = tabDeterminer(value);
         setAttributes(attributes);
        }
      } catch (e) {
        console.error("Reading role error:", e);
      }
    };
    getData();
  }, []);

  const tabDeterminer = (position: string) => {
    if (position == "barangay-staff") {
      return {
         tabColor : "#0f9d57",
         allowedTabs : ["/(tabs)", "/(tabs)/reports"],
         position
      };
    }

    if (position == "driver") {
      return {
         tabColor : "#ea580c",
         allowedTabs : ["/(tabs)/dashboard", "/(tabs)/collection", "/(tabs)/history"],
         position
      };
    }

    if (position == "inspector") {
       return {
         tabColor : "#2563eb",
         allowedTabs : ["/(tabs)/truck-list", "/(tabs)/truck-report"],
         position
      };
    }
  }

  console.log(attributes)


  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: attributes.tabColor,
        tabBarInactiveTintColor: "#6b7280",
        tabBarStyle: {
          backgroundColor: "#f9fafb",
          borderTopWidth: 0,
          paddingBottom: 5,
          height: 53,
        },
        tabBarLabelStyle: {
          fontFamily: "medium",
          fontSize: 9,
        },
      }}
    >

      {/* Staff Tabs */}
        <Tabs.Screen
          name="index"
          options={{
            title: "Submit Report",
            tabBarIcon: ({ color }) => (
              <AntDesign name="file" size={22} color={color} />
            ),
             href : attributes.position == "barangay-staff" ?  attributes.allowedTabs[0] : null,
          }}
        />

         <Tabs.Screen
        name="reports"
        options={{
          title: "My Reports",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="history" size={28} color={color} />
          ),
           href :  attributes.position == "barangay-staff" ?   attributes.allowedTabs[1] : null,
        }}
      />


      
      {/* Driver Tabs */}

      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => (
           <MaterialIcons name="dashboard" size={24} color={color} />
          ),

          href : attributes.position == "driver" ?  attributes.allowedTabs[0] : null,
        }}
      />


        <Tabs.Screen
        name="collection"
        options={{
          title: "Collection",
          tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="history" size={24} color={color} />
          ),

          href : attributes.position === "driver" ? attributes.allowedTabs[1] : null,
        }}
      />

        <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({ color }) => (
          <Entypo name="list" size={24} color={color} />
          ),

          href : attributes.position === "driver" ?  attributes.allowedTabs[2] : null,
        }}
      />

      {/* Inspector Tab */}


         <Tabs.Screen
        name="truck-list"
        options={{
          title: "Trucks",
          tabBarIcon: ({ color }) => (
          <MaterialCommunityIcons name="truck" size={24} color={color} />
          ),

          href : attributes.position == "inspector" ? attributes.allowedTabs[0] : null,
        }}/>

        <Tabs.Screen
        name="truck-report"
        options={{
          title: "Reports",
          tabBarIcon: ({ color }) => (
          <Entypo name="list" size={24} color={color} />
          ),

          href : attributes.position == "inspector" ?  attributes.allowedTabs[1] : null,
        }}/>




      {/* Common Tabs */}


       <Tabs.Screen
        name="notification"
        options={{
          title: "Notification",
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="bell" size={22} color={color} />
          ),
            href : attributes.role == "inspector" || attributes.role == "driver"
             ?  "/(tabs)/notification" : null
        }}/>


       <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="face-man-profile"
              size={28}
              color={color}
            />
          )}}/>

      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => (
            <Octicons name="gear" size={24} color={color} />
          )}}/>

    </Tabs>
  );
}
