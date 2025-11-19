import ThemeView from "@/components/ThemeView";
import ThemeText from "@/components/ThemeText";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import ThemeInput from "@/components/ThemeInput";
import ThemeButton from "@/components/ThemeButton";
import { useRef, useEffect, useState } from "react";
import { Animated, StyleSheet } from "react-native";
import { router } from "expo-router";
import { ValidateCodeService } from "@/service/POST";
import { useAlert } from "@/utils/general";
import { codeAtom, useSetAtom } from "@/hooks/atoms";
export default function ValidateCode() {
  const imageScale = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const setCode = useSetAtom(codeAtom);
  const [data, setField] = useState<any>({
    field: "",
  });

  const handleRequest = async () => {
    
    if(!data.field) {
      useAlert("Error", "Please enter code.");
      return;
    }


    if(!data.field) {
      useAlert("Error", "Please enter your email or phone number.");
      return;
    }

    const response = await ValidateCodeService(data.field);

    if (response.status == "User not found") {
      useAlert("Error", "User not found.");
      return;
    }

    if (response.status.includes("successfully")) {
        setCode(data.field);
      return router.push("/reset-password");
    }
  };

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
  }, []);


  
  return (
    <ThemeView>
      <Animated.View
        style={[
          styles.logo,
          { backgroundColor: "#dc2626" },
          {
            transform: [{ scale: imageScale }],
          },
        ]}
      >
        <MaterialIcons name="lock-reset" size={90} color="white" />
      </Animated.View>
      <Animated.View style={{ opacity: textOpacity, width: "100%" }}>
        <ThemeText type="h2" color="dgray" fontStyle="semi" style={styles.text}>
          Forgot Password
        </ThemeText>

        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={styles.text}
        >
          Enter the code you received via email to reset your password
        </ThemeText>

        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={{ marginTop: 15 }}
        >
          Enter Code
        </ThemeText>

        <ThemeInput
          placeholder="Enter Code"
          style={{ marginTop: 5 }}
          value={data.field}
          name="field"
          onChangeValue={setField}
        />

        <ThemeButton
          type="h5"
          color="red"
          textColor="white"
          fontStyle="medium"
          onPress={() => handleRequest()}
          style={{
            paddingBottom: 12,
            marginTop: 20,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Enter Code
        </ThemeButton>

         <ThemeButton
          type="h6"
          color="white"
          textColor="lgray"
          fontStyle="medium"
          onPress={() => router.push("/login")}
          style={{
            
            marginTop: 10,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
         Back to login
        </ThemeButton>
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
    paddingRight: 5,
  },
  text: {
    textAlign: "center",
  },
});
