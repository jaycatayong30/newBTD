import React, { useEffect, useState } from "react";
import { View, StyleSheet, Linking, Platform } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { viewTruck, useAtom } from "@/hooks/atoms";
import supabase from "@/hooks/supabase";

export default function TruckLocation() {
  const [truck] = useAtom(viewTruck);
  const [location, setLocation] = useState<any>([]);

  const GET = async () => {
    const { data } = await supabase
      .from("location_pool")
      .select("coord")
      .eq("driver", truck.assigned_driver);

    if (data) {
      setLocation(data);
    }
  };

  useEffect(() => {
    GET();
  }, []);

  useEffect(() => {
     

    const channel = supabase
      .channel(`location-updates-${truck.assigned_driver}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "location_pool",
          filter: `driver=eq.${truck.assigned_driver}`,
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
  }, []);

  const INITIAL_REGION = {
    latitude: 14.5995,
    longitude: 121.0,
    latitudeDelta: 2,
    longitudeDelta: 2,
  };

  const openGoogleMaps = (lat: number, lng: number) => {
    const url = Platform.select({
      ios: `maps://?daddr=${lat},${lng}`,
      android: `google.navigation:q=${lat},${lng}`,
    });
    if (url) {
      Linking.openURL(url).catch((err) =>
        console.error("Failed to open maps:", err)
      );
    }
  };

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
        {location?.map((point: any, key : any) => (
          <Marker
            key={key}
             image={require("../assets/images/truck_pin.png")}
            coordinate={{
              latitude: point.coord.latitude,
              longitude: point.coord.longitude,
            }}
           
            onPress={() => openGoogleMaps(point.coord.latitude, point.coord.longitude)}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
