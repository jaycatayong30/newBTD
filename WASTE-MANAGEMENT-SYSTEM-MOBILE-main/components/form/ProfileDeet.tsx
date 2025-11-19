import Octicons from "@expo/vector-icons/Octicons";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { Platform } from "react-native";
import ThemeButton from "@/components/ThemeButton";
import ThemeInput from "@/components/ThemeInput";
import { useEffect, useState } from "react";
import ThemeText from "../ThemeText";
import { TouchableOpacity, StyleSheet, View, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
import { useAlert } from "@/utils/general";

export default function Profile() {
  const dateFormatter = (date: any) => {
    const options: any = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date(date).toLocaleDateString("en-US", options);
  };

  const [currentGender, setCurrentGender] = useState("");
  const [isHidden, setIsHidden] = useState(false);

  const [date, setDate] = useState<Date>(new Date());
  const [show, setShow] = useState<boolean>(false);

  const onChange = (
    event: DateTimePickerEvent,
    selectedDate?: Date | undefined
  ) => {
    setShow(Platform.OS === "ios");
    if (selectedDate) {
      setData((prev: any) => ({
        ...prev,
        birthday: dateFormatter(selectedDate),
      }));
      setDate(selectedDate);
    }
  };

  const handleSelect = (gender: string) => {
    setIsHidden(!isHidden);
    setData((prev: any) => ({
      ...prev,
      gender: gender,
    }));
    setCurrentGender(gender);
  };

  const [data, setData] = useState<any>({});

  useEffect(() => {
    const GET = async () => {
      const email = await AsyncStorage.getItem("email");
      const { data }: any = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .single();

      setData(data);
    };

    GET();
  }, []);

  const handleEditProfile = async () => {
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
   
    if (
      !data.email ||
      !data.phone ||
      !data.birthday ||
      !data.gender ||
      !data.address ||
      !data.license_no
    ) {
      useAlert("Error", "Please fill out all the required fields.");
      return;
    }

      if (!emailRegex.test(data.email)) {
      useAlert("Error", "Invalid email format.");
      return;
    }

      if (data.phone.length != 11) {
      useAlert("Error", "Phone number must be 11 digits.");
      return;
    }

    console.log("Test")

    const { data: res, error} : any = await supabase
      .from("users")
      .update({
        email: data.email,
        phone: data.phone,
        birthday: data.birthday,
        gender: data.gender,
        address: data.address,
        license_no: data?.license_no || null,
      })
      .eq("email", data.email)
    

    if (error) {
      useAlert("Error", error.message);
      return;
    }
    
    useAlert("Notice", "Profile updated successfully.");
 

    
  };

  const gender = ["Male", "Female", "Other"];
  return (
    <>
      <ThemeText type="h6" color="dgray" fontStyle="semi">
        Email
      </ThemeText>

      <ThemeInput
        isPassword={false}
        value={data.email}
        name="email"
        onChangeValue={setData}
        placeholder="Enter your email"
      ></ThemeInput>

      <ThemeText
        type="h6"
        color="dgray"
        fontStyle="semi"
        style={{ marginTop: 15 }}
      >
        Phone Number
      </ThemeText>

      <ThemeInput
        isPassword={false}
        name="phone"
        onChangeValue={setData}
        value={data.phone}
        placeholder="Enter your phone number"
      ></ThemeInput>

      {data.license_no && (
        <>
          <ThemeText
            type="h6"
            color="dgray"
            fontStyle="semi"
            style={{ marginTop: 15 }}
          >
            License Number
          </ThemeText>

          <ThemeInput
            isPassword={false}
            value={data.license_no}
            name="license_no"
            onChangeValue={setData}
            placeholder="Enter your license number"
          ></ThemeInput>
        </>
      )}

      <ThemeText
        type="h6"
        color="dgray"
        fontStyle="semi"
        style={{ marginTop: 15 }}
      >
        Birthday: {data.birthday}
      </ThemeText>

      <TouchableOpacity
        style={{
          marginTop: 10,
          borderColor: "#d1d5db",
          borderWidth: 1,
          padding: 10,
          borderRadius: 5,
        }}
        onPress={() => setShow(true)}
      >
        <ThemeText type="h6" color="lgray">
          {date.toDateString()}
        </ThemeText>
      </TouchableOpacity>
      {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}

      <ThemeText
        type="h6"
        color="dgray"
        fontStyle="semi"
        style={{ marginTop: 15 }}
      >
        Gender: {data.gender}
      </ThemeText>

      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setIsHidden(!isHidden)}
      >
        <ThemeText type="h6" color="lgray" fontStyle="regular">
          {currentGender || "Gender"}
        </ThemeText>
        <Octicons name="chevron-down" size={15} color="#4b5563" />
      </TouchableOpacity>

      {isHidden && (
        <View style={[styles.dropdownList, { right: 0 }]}>
          {gender.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleSelect(item)}
              style={styles.dropdownItem}
            >
              <ThemeText type="h6" color="dgray" fontStyle="regular">
                {item}
              </ThemeText>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <ThemeText
        type="h6"
        color="dgray"
        fontStyle="semi"
        style={{ marginTop: 15 }}
      >
        Home Address
      </ThemeText>

      <ThemeInput
        isPassword={false}
        placeholder="Enter your address"
        value={data.address}
        name="address"
        onChangeValue={setData}
      ></ThemeInput>

      <ThemeButton
        type="h6"
        color="green"
        textColor="white"
        fontStyle="medium"
        onPress={() => handleEditProfile()}
        style={{
          paddingBottom: 12,
          marginTop: 20,
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Edit Profile
      </ThemeButton>
    </>
  );
}

const styles = StyleSheet.create({
  dropdown: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  dropdownList: {
    marginTop: 10,
    borderColor: "#d1d5db",
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: "#fff",

    width: "100%",
    zIndex: 1,
  },
  dropdownItem: {
    padding: 10,
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    marginBottom: 5,
  },
});
