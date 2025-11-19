import React, { useCallback, useEffect, useState } from "react";
import { View, StyleSheet, Linking, Platform } from "react-native";
import MapView, { Marker, Polygon, PROVIDER_GOOGLE } from "react-native-maps";
import StartButton from "@/components/buttons/StarButton";
import { routesAtom, useAtom, submitAtom } from "@/hooks/atoms";
import supabase from "@/hooks/supabase";
import { router } from "expo-router";
import { useAlert } from "@/utils/general";
import SubmitWaste from "@/components/modal/SubmitWaste";
import AsyncStorage from "@react-native-async-storage/async-storage";

import * as TaskManager from "expo-task-manager";
import * as Location from "expo-location";

const BACKGROUND_LOCATION_TASK = "BACKGROUND_LOCATION_TASK";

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

      const {  error} =  await supabase.from("location_pool").delete().eq("driver", name);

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

export default function RouteViewer() {
  const [routes] = useAtom(routesAtom);
  const [submit, setSubmit] = useAtom(submitAtom);
  const [locations, setLocation] = useState<any>([]);


  const INITIAL_REGION = {
    latitude: 14.5995,
    longitude: 121.0,
    latitudeDelta: 2,
    longitudeDelta: 2,
  };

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

  useEffect(() => {
    const fetchLocations = async () => {
      const name = await AsyncStorage.getItem("name");
      
     const channel = supabase
        .channel(`location-updates-${name}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "location_pool",
            filter: `driver=eq.${name}`,
          },
          (payload: any) => {
            const { coord } = payload.new;
            
            setLocation([coord]);
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    };

    fetchLocations();
  }, []);

  const openGoogleMapsRoute = useCallback(
  async (coords: any) => {
    if (!coords || coords.length <= 0) return;

    let url: string | undefined = "";

   
    if (coords.length === 1) {
      
      const location = await Location.getCurrentPositionAsync({});
      const currentLat = location.coords.latitude;
      const currentLon = location.coords.longitude;

      const destLat = coords[0].latitude;
      const destLon = coords[0].longitude;

      url = Platform.select({
        android: `https://www.google.com/maps/dir/?api=1&origin=${currentLat},${currentLon}&destination=${destLat},${destLon}&travelmode=driving`,
      });

      console.log("➡️ Single Route:", url);
    }

 
    else if (coords.length > 1) {
      const origin = `${coords[0].latitude},${coords[0].longitude}`;
      const destination = `${coords[coords.length - 1].latitude},${coords[coords.length - 1].longitude}`;

      const waypoints = coords
        .slice(1, -1)
        .map((c: any) => `${c.latitude},${c.longitude}`)
        .join("|");

      url = Platform.select({
        android: `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoints}&travelmode=driving`,
      });

      console.log("🗺️ Multi Route:", url);
    }

    
    if (url) {
      Linking.openURL(url).catch((err) =>
        console.error("Failed to open maps:", err)
      );
    }
  },
  []
);

  const handleEditStatus = useCallback(async (status: any) => {
    const { error } = await supabase
      .from("routes")
      .update({ collection_status: status })
      .eq("id", routes.id);

    if (error) {
      console.log(error);
    }

    if (status === "Paused") {
      router.push("/(tabs)/dashboard");
      useAlert("Notice", "Route has been paused.");
      await Location.stopLocationUpdatesAsync(BACKGROUND_LOCATION_TASK);  
      return;
    }
  }, []);

  const handleOpenModal = () => {
    setSubmit(true);
  };

  const coords = routes.assigned_route?.[0]?.coords || [];

 
  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={INITIAL_REGION}
        paddingAdjustmentBehavior="always"
        followsUserLocation={true}
        showsTraffic={true}
        zoomEnabled={true}
        toolbarEnabled={true}
        showsBuildings={true}
        mapType="standard"
      >
        {coords.map((coord: any, index: number) => (
          <Marker
            key={index}
            coordinate={coord}
            title={routes.assigned_route[0].name}
            description={`Route ${index + 1}`}
          />
        ))}

        {locations.length > 0 &&
          locations.map((coord: any, index: number) => {
            if (!coord?.latitude || !coord?.longitude) return null;
            return (
              <Marker
                key={index}
                coordinate={coord}
                image={require("../assets/images/truck_pin.png")}
              />
            );
          })}

        {coords.length > 2 && (
          <Polygon
            coordinates={coords}
            strokeColor="rgba(0,0,255,0.8)"
            fillColor="rgba(0,0,255,0.2)"
            strokeWidth={2}
          />
        )}
      </MapView>

      <StartButton
        currentRoute={routes.assigned_route[0].name}
        navFunction={() => openGoogleMapsRoute(coords)}
        pauseFunction={() => handleEditStatus("Paused")}
        completedFunction={() => handleOpenModal()}
      />
      {submit && <SubmitWaste />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
