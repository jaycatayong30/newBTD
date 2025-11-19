import ThemeView from "@/components/ThemeView";
import ThemeText from "@/components/ThemeText";

import {
  ScrollView,
} from "react-native";
import Profile from "@/components/form/ProfileDeet";
 
export default function ProfileScreen() {
 
  const settings = [
    {
      name: "Personal Information",
      desc: "Update your personal details and contact information",
    },
    
  ];

   
  return (
    <ThemeView style={{ flex: 1, paddingBottom: 20 }}>
      <ThemeText
        type="h2"
        color="dgray"
        fontStyle="medium"
        style={{ textAlign: "left", width: "100%" }}
      >
        {settings[0].name}
      </ThemeText>
      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="medium"
        style={{ textAlign: "left", width: "100%" }}
      >
        {settings[0].desc}
      </ThemeText>

       

      <ScrollView
        contentContainerStyle={{ padding: 5 }}
        style={{ flex: 1, marginTop: 20, width: "100%" }}
      >
       
      <Profile />
      
      </ScrollView>
    </ThemeView>
  );
}
 