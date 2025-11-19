import { TextInput, StyleSheet, View, TouchableOpacity } from "react-native";
import { useState } from "react";
import Feather from "@expo/vector-icons/Feather";

export default function ThemeInput({
  placeholder,
  style,
  onChangeValue,
  value,
  isPassword = false,
  name,
  isNumeric,
  isReadOnly = false
}: {
  placeholder: string;
  style?: object;
  onChangeValue?: any
  value?: string;
  isPassword?: boolean;
  name? : any;
  isNumeric?: boolean
  isReadOnly?: boolean
}) {
  const [isHidden, setIsHidden] = useState(true);

  

  return (
    <View style={{ width: "100%" }}>
      <TextInput
        placeholderTextColor="#888"
        secureTextEntry={isHidden && isPassword}
        value={value}
        keyboardType={isNumeric ? "numeric" : "default"} 
        onChangeText={(text)=>onChangeValue((prev : any) => ({ ...prev, [name]: text }))}
        placeholder={placeholder}
        readOnly={isReadOnly}
        style={[styles.input, style]}
      />
      {isPassword && (
        <TouchableOpacity
          style={{
            position: "absolute",
            right: 16,
            top: 21,
          }}
          onPress={() => setIsHidden(!isHidden)}
        >
          <Feather
            name={isHidden ? "eye-off" : "eye"}
            size={17}
            color="#888"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontFamily: "regular",
  },
});
