import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
   

  const [loaded] = useFonts({
    regular: require("../assets/fonts/TikTokSans_24pt-Regular.ttf"),
    medium: require("../assets/fonts/TikTokSans_28pt-Medium.ttf"),
    semi: require("../assets/fonts/TikTokSans-SemiBold.ttf"),
    bold: require("../assets/fonts/TikTokSans-Bold.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="reset" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen
          name="inspector-register"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="driver-register" options={{ headerShown: false }} />
        <Stack.Screen name="route-viewer" options={{ headerShown: false }} />
        <Stack.Screen name="reset-password" options={{ headerShown: false }} />
        <Stack.Screen name="request-code" options={{ headerShown: false }} />
        <Stack.Screen name="truck-location" options={{ headerShown: false }} />
         <Stack.Screen name="validate-code" options={{ headerShown: false }} />
          <Stack.Screen name="staff-register" options={{ headerShown: false }} />

        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
