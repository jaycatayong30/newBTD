import { ReactNode } from "react";
import { Text, TextProps } from "react-native";

export default function ThemeText({
  type,
  color,
  children,
  fontStyle,
  style,
  numberOfLines,
  ellipsizeMode,
}: {
  type: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "h7" | "h8" | "p";
  color:
    | "body"
    | "white"
    | "green"
    | "dgray"
    | "lgray"
    | "llgray"
    | "orange"
    | "red"
    | "blue";
  fontStyle?: "regular" | "medium" | "semi" | "bold";
  children: ReactNode;
  style?: object;
  numberOfLines?: number;
  ellipsizeMode?: TextProps["ellipsizeMode"];
}) {
  const pallete = {
    light: {
      body: "#f9fafb",
      white: "#f9fafb",
      green: "#0f9d57",
      dgray: "#4b5563",
      lgray: "#888",
      llgray: "#939397",
      orange: "#ea580c",
      red: "#dc2626",
      blue: "#1c4fd4",
      dblue: "#101b28",
    },
    dark: {
      body: "#4b5563",
      white: "#f9fafb",
      green: "#0f9d57",
      dgray: "#4b5563",
      lgray: "#888",
      llgray: "#939397",
      orange: "#ea580c",
      red: "#dc2626",
      blue: "#1c4fd4",
      dblue: "#101b28",
    },
  };

  const fontSizeMap: { [key: string]: number } = {
    h1: 32,
    h2: 24,
    h3: 20,
    h4: 18,
    h5: 16,
    h6: 14,
    h7: 12,
    h8: 10,
    p: 16,
  };

  return (
    <Text
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}
      style={[
        {
          color: pallete.light[color],
          fontSize: fontSizeMap[type],
          fontFamily: fontStyle ?? "regular",
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
