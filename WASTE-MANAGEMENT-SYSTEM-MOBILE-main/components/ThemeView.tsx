import React, { ReactNode } from "react";
import { View, StyleSheet } from "react-native";

export default function ThemeView({
  children,
  style,
}: {
  children: ReactNode;
  style?: object;
}) {
    
  const isDarkMode = false; 


  return <View style={[styles.container, style, {backgroundColor : isDarkMode ? '#202020' : '#f9fafb'}]}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
});
