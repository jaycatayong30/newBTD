import ThemeText from "../ThemeText";
import ThemeInput from "../ThemeInput";
import ThemeButton from "../ThemeButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
import { useState } from "react";
import { useAlert } from "@/utils/general";
import { router } from "expo-router";

export default function Security() {
  const [settings, setSettings] = useState<any>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleResetPassword = async () => {
    if (
      !settings.newPassword ||
      !settings.confirmPassword ||
      !settings.currentPassword
    ) {
      useAlert("Error", "Fill in all fields.");
      return;
    }

    const email = await AsyncStorage.getItem("email");

    const { data }: any = await supabase
      .from("users")
      .select("password")
      .eq("email", email)
      .single();

    if (data.password != settings.currentPassword) {
      useAlert("Error", "Current password is incorrect.");
      return;
    }

    if (settings.newPassword != settings.confirmPassword) {
      useAlert("Error", "New password and confirm password do not match.");
      return;
    }

    if (settings.newPassword.length < 8) {
      useAlert("Error", "Password must be at least 8 characters long.");
      return;
    }

    const res = await supabase
      .from("users")
      .update({ password: settings.newPassword })
      .eq("email", email);

    useAlert("Notice", res.error ? res.error.message : "Password reset.");

    setSettings({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleLogout = async () => {
    const { error } = await supabase
      .from("users")
      .update({ status: "Offline", last_active: new Date().toLocaleTimeString() })
      .eq("email", await AsyncStorage.getItem("email"));

      if (error) {
        useAlert("Error", error.message);
        return;
      }

    await AsyncStorage.clear();
    router.replace("/login");
  };

  return (
    <>
      <ThemeText type="h6" color="dgray" fontStyle="semi">
        Current Password
      </ThemeText>

      <ThemeInput
        isPassword={false}
        onChangeValue={setSettings}
        name={"currentPassword"}
        value={settings.currentPassword}
        placeholder="Enter your password"
      ></ThemeInput>

      <ThemeText
        type="h6"
        color="dgray"
        fontStyle="semi"
        style={{ marginTop: 15 }}
      >
        New Password
      </ThemeText>

      <ThemeInput
        isPassword={false}
        onChangeValue={setSettings}
        value={settings.newPassword}
        name={"newPassword"}
        placeholder="Enter your new password"
      ></ThemeInput>

      <ThemeText
        type="h6"
        color="dgray"
        fontStyle="semi"
        style={{ marginTop: 15 }}
      >
        Confirm Password
      </ThemeText>

      <ThemeInput
        isPassword={false}
        onChangeValue={setSettings}
        value={settings.confirmPassword}
        name={"confirmPassword"}
        placeholder="Confirm new password"
      ></ThemeInput>

      <ThemeButton
        type="h6"
        color="green"
        textColor="white"
        fontStyle="medium"
        onPress={handleResetPassword}
        style={{
          paddingBottom: 12,
          marginTop: 20,
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Update Password
      </ThemeButton>

      <ThemeButton
        type="h6"
        color="red"
        textColor="white"
        fontStyle="medium"
        onPress={handleLogout}
        style={{
          paddingBottom: 12,
          marginTop: 10,
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Logout
      </ThemeButton>
    </>
  );
}
