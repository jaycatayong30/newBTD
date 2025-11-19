import ThemeView from "@/components/ThemeView";
import ThemeText from "@/components/ThemeText";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import ThemeInput from "@/components/ThemeInput";
import ThemeButton from "@/components/ThemeButton";
import { useRef, useEffect, useState } from "react";
import { Animated, StyleSheet } from "react-native";
import { router } from "expo-router";
import { ResetPasswordService } from "@/service/POST";
import { useAlert } from "@/utils/general";
import { codeAtom, useAtom } from "@/hooks/atoms";
export default function ResetPassword() {
  const imageScale = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const [code] = useAtom(codeAtom);

  const [data, setData] = useState<any>({
    password: "",
    cpassword: "",
  });

  const handleReset = async () => {
   
    if (!data.password || !data.cpassword) {
      alert("All fields are required");
      return;
    }
 

    if (data.password !== data.cpassword) {
      useAlert("Error", "Passwords do not match.");
      return;
    }

    if (data.password.length < 8) {
      useAlert("Error", "Password must be at least 8 characters long.");
      return;
    }
    

    const response = await ResetPasswordService({
      code: code,
      password: data.password
    });

    useAlert("Notice", response.status);

    if (response.status.includes("successfully")) {
      return router.push("/login");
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
          Reset Password
        </ThemeText>

        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={styles.text}
        >
          Enter the code sent to your email to reset your password.
        </ThemeText>


        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={{ marginTop: 15 }}
        >
          Enter new password
        </ThemeText>

        <ThemeInput
          isPassword={true}
          name="password"
          value={data.password}
          onChangeValue={setData}
          placeholder={"Enter new password"}
        ></ThemeInput>

        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={{ marginTop: 15 }}
        >
          Confirm new password
        </ThemeText>

        <ThemeInput
          name="cpassword"
          value={data.cpassword}
          onChangeValue={setData}
          isPassword={true}
          placeholder={"Confirm new password"}
        ></ThemeInput>

        <ThemeButton
          type="h5"
          color="red"
          textColor="white"
          fontStyle="medium"
          onPress={() => handleReset()}
          style={{
            paddingBottom: 12,
            marginTop: 20,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Reset Password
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
