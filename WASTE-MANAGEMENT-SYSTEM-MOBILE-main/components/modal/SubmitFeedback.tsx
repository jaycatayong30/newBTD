import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
} from "react-native";

import ThemeButton from "@/components/ThemeButton";
import ThemeText from "../ThemeText";
import { useEffect, useState } from "react";
import Octicons from "@expo/vector-icons/Octicons";
import { useSetAtom, submitFeedback, viewTruck, useAtom } from "@/hooks/atoms";
import supabase from "@/hooks/supabase";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useAlert } from "@/utils/general";
import ThemeInput from "../ThemeInput";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SubmitFeedback() {
  const setClose = useSetAtom(submitFeedback);
  const [data] = useAtom(viewTruck);
  const star = ["1", "2", "3", "4", "5"];
  const status_options = ["Completed", "Under Review", "Unfinished"];

  const [openDropdown, setOpenDropdown] = useState(false);
  const [wasteData, setWasteData] = useState<any>({});
  const [activeDropdown, setActiveDropdown] = useState("");
  const [status, setStatus] = useState({
    status: "",
    rate: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState({
    description: "",
  });

  const handleOpenDropdown = (name: string) => {
    setOpenDropdown(!openDropdown);
    setActiveDropdown(name);
  };

  useEffect(() => {
    const GET = async () => {
     
      console.log(data)

      const { data: wasteDetails, error }: any = await supabase
        .from("waste")
        .select("*")
        .eq("driver", data.assigned_driver)
        .eq("truck", data.truck_model)
        .order("created_at", { ascending: false })
        .limit(1);


      if (error) {
        console.log(error);
      }

      

      if(wasteDetails?.length === 0){
       useAlert("Notice", "This waste collection is past due and not inspected on time.");
       setClose(false);
       return
      }

      setWasteData(wasteDetails?.[0] || {});
    };

    GET();
  }, [data.assigned_driver]);

  const handleSelect = (name: any, value: string) => {
    setOpenDropdown(false);
    setFeedback((prev) => ({
      ...prev,
      [name]: value,
    }));
    setStatus((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(false);
    const name = await AsyncStorage.getItem("name");

    if (!feedback.description || !status.status || !status.rate) {
      return useAlert("Error", "Please fill all fields");
    }

    const { error } = await supabase
      .from("waste")
      .update({
        status: status.status,
        description: feedback.description,
        feedback: status.rate,
        inspector: name,
      })
      .eq("id", wasteData.id);

    const { error: error4 } = await supabase.from("notification").insert({
      title: `Waste Inspection ${status.status}`,
      type: "Waste Inspection Completed",
      description: `Waste Inspection marked as ${status.status} by ${name}
               at ${new Date().toLocaleTimeString()}`,
      reporter: name,
      status: status.status,
      isUnread: true,
    });

    console.log(error4, "TEst ko");

    if (error) {
      console.log(error);
    }

    setIsLoading(true);
    useAlert("Success", "Feedback submitted successfully");
    setClose(false);
  };



  if (!wasteData.finished_time)
    return (
      <View style={style.wrapper}>
        <View style={style.container}>
        <TouchableOpacity onPress={() => setClose(false)} style={[style.close,{top: 15, right : 15}]}>
          <AntDesign name="close" size={20} color="#4b5563" />
        </TouchableOpacity>

        <ThemeText
          type="h5"
          color="dgray"
          fontStyle="medium"
          style={{ textAlign: "left", width: "100%" }}
        >
       Loading Please Wait
        </ThemeText>
        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={{ textAlign: "left", width: "100%" }}
        >
        Thank you for your patience
        </ThemeText>
      </View>
       </View>
    );

  return (
    <View style={style.wrapper}>
      <ScrollView
        style={style.container}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity onPress={() => setClose(false)} style={style.close}>
          <AntDesign name="close" size={20} color="#4b5563" />
        </TouchableOpacity>

        <ThemeText
          type="h5"
          color="dgray"
          fontStyle="medium"
          style={{ textAlign: "left", width: "100%" }}
        >
          Submit Feedback
        </ThemeText>
        <ThemeText
          type="h6"
          color="lgray"
          fontStyle="medium"
          style={{ textAlign: "left", width: "100%" }}
        >
          See truck waste collection progress
        </ThemeText>

        {wasteData?.id && (
          <>
            <ThemeText
              type="h6"
              color="white"
              style={{
                backgroundColor:
                  wasteData.status == "Completed" ? "#0f9d57" : "#dc2626",
                width: "fit-content",
                paddingHorizontal: 10,
                paddingVertical: 5,
                textAlign: "left",
                marginTop: 53,
                zIndex: 100,
                position: "absolute",
                left: 10,
              }}
            >
              {wasteData.status}
            </ThemeText>
            <Image
              source={{ uri: wasteData.proof_image }}
              style={{
                width: "100%",
                height: 300,
                marginTop: 5,
                borderRadius: 5,
              }}
            />

            <View
              style={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <View style={{ width: "49%" }}>
                <ThemeText
                  type="h6"
                  color="dgray"
                  fontStyle="semi"
                  style={[style.text, { marginTop: 15 }]}
                >
                  Route Name
                </ThemeText>
                <ThemeInput
                  isReadOnly={true}
                  placeholder=""
                  value={wasteData?.route}
                />
              </View>
              <View style={{ width: "49%" }}>
                <ThemeText
                  type="h6"
                  color="dgray"
                  fontStyle="semi"
                  style={[style.text, { marginTop: 15 }]}
                >
                  Collected Waste (kg)
                </ThemeText>
                <ThemeInput
                  isReadOnly={true}
                  placeholder="Start Time"
                  value={wasteData?.waste_vol}
                />
              </View>
            </View>

            <View style={{ width: "100%" }}>
              <ThemeText
                type="h6"
                color="dgray"
                fontStyle="semi"
                style={[style.text, { marginTop: 15 }]}
              >
                Scheduled Time
              </ThemeText>
              <ThemeInput
                placeholder="Start Time"
                isReadOnly={true}
                value={`Start ${wasteData?.time?.start || ""} - End ${
                  wasteData?.time?.end || ""
                }`}
              />
            </View>

            <View
              style={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <View style={{ width: "49%" }}>
                <ThemeText
                  type="h6"
                  color="dgray"
                  fontStyle="semi"
                  style={[style.text, { marginTop: 15 }]}
                >
                  Start Time
                </ThemeText>
                <ThemeInput
                  isReadOnly={true}
                  placeholder="Start Time"
                  value={wasteData?.start_time}
                />
              </View>
              <View style={{ width: "49%" }}>
                <ThemeText
                  type="h6"
                  color="dgray"
                  fontStyle="semi"
                  style={[style.text, { marginTop: 15 }]}
                >
                  End Time
                </ThemeText>
                <ThemeInput
                  isReadOnly={true}
                  placeholder="Start Time"
                  value={wasteData?.finished_time}
                />
              </View>
            </View>
          </>
        )}

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ width: "49%" }}>
            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={[style.text, { marginTop: 15 }]}
            >
              Status
            </ThemeText>

            <TouchableOpacity
              style={style.dropdown}
              onPress={() => handleOpenDropdown("status")}
            >
              <ThemeText type="h6" color="lgray" fontStyle="regular">
                {status.status ? status.status : "Select Status"}
              </ThemeText>
              <Octicons name="chevron-down" size={19} color="#4b5563" />
            </TouchableOpacity>

            {openDropdown && activeDropdown == "status" && (
              <View
                style={{
                  position: "absolute",
                  top: 60,
                  left: 0,
                  right: 0,
                  zIndex: 999,

                  borderColor: "#d1d5db",
                  borderWidth: 1,
                  borderRadius: 5,
                  backgroundColor: "#f9fafb",
                  padding: 5,
                }}
              >
                {status_options.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleSelect("status", item)}
                    style={{
                      padding: 5,
                      backgroundColor: "#f9fafb",
                      borderRadius: 5,
                      zIndex: 500,
                    }}
                  >
                    <ThemeText type="h6" color="dgray" fontStyle="regular">
                      {item}
                    </ThemeText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View style={{ width: "49%" }}>
            <ThemeText
              type="h6"
              color="dgray"
              fontStyle="semi"
              style={[style.text, { marginTop: 15 }]}
            >
              Rate
            </ThemeText>

            <TouchableOpacity
              style={style.dropdown}
              onPress={() => handleOpenDropdown("rate")}
            >
              <ThemeText type="h6" color="lgray" fontStyle="regular">
                {status.rate ? status.rate : "Rate driver"}
              </ThemeText>
              <Octicons name="chevron-down" size={19} color="#4b5563" />
            </TouchableOpacity>

            {openDropdown && activeDropdown == "rate" && (
              <View
                style={{
                  position: "absolute",
                  top: 60,
                  left: 0,
                  right: 0,
                  zIndex: 999,

                  borderColor: "#d1d5db",
                  borderWidth: 1,
                  borderRadius: 5,
                  backgroundColor: "#f9fafb",
                  padding: 5,
                }}
              >
                {star.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => handleSelect("rate", item)}
                    style={{
                      padding: 5,
                      backgroundColor: "#f9fafb",
                      borderRadius: 5,
                      zIndex: 500,
                    }}
                  >
                    <ThemeText type="h6" color="dgray" fontStyle="regular">
                      {item}
                    </ThemeText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        <ThemeText
          type="h6"
          color="dgray"
          fontStyle="semi"
          style={[style.text, { marginTop: 15 }]}
        >
          Feedback
        </ThemeText>
        <TextInput
          style={style.textArea}
          multiline={true}
          onChangeText={(text) =>
            setFeedback((prev) => ({ ...prev, description: text }))
          }
          value={feedback.description}
          numberOfLines={2}
          placeholder="Type your message..."
        />

        {wasteData?.id && (
          <ThemeButton
            type="h6"
            color="green"
            textColor="white"
            fontStyle="medium"
            onPress={handleSubmit}
            style={{
              paddingBottom: 12,
              marginTop: 20,
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Submit Feedback
          </ThemeButton>
        )}
      </ScrollView>
    </View>
  );
}

const style = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    maxHeight: "80%",
  },
  container: {
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
    backgroundColor: "#f9fafb",
    padding: 18,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  close: {
    position: "absolute",
    top: -3,
    right: -2,
    alignSelf: "center",
    zIndex: 5,
  },
  dropdown: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    padding: 5,
    paddingHorizontal: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#d1d5db",
    maxWidth: "100%",
  },
  text: {
    textAlign: "left",
  },
  textArea: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontFamily: "regular",
    width: "100%",
    height: 60,
    textAlignVertical: "top",
    paddingHorizontal: 12,
  },
});
