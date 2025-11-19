import { useEffect, useState } from "react";
import ThemeText from "../ThemeText";
import AsyncStorage from "@react-native-async-storage/async-storage";
import supabase from "@/hooks/supabase";
export default function WorkDetails() {
  const [data, setData] = useState<any>({});
  useEffect(() => {
    const GET = async () => {
      const email = await AsyncStorage.getItem("email");
      const { data }: any = await supabase
        .from("users")
        .select("*")
        .eq("email", email);

      setData(data[0]);
    };

    GET();
  }, []);
  return (
    <>
      <ThemeText type="h6" color="dgray" fontStyle="semi">
        Employee ID
      </ThemeText>

      <ThemeText
        type="h6"
        color="dgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
        {data.employee_id}
      </ThemeText>

      <ThemeText
        style={{ marginTop: 10 }}
        type="h6"
        color="dgray"
        fontStyle="semi"
      >
        Position
      </ThemeText>

      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
        {data?.position?.toUpperCase()}
      </ThemeText>

      {data.barangay &&(
        <>
           <ThemeText
        style={{ marginTop: 10 }}
        type="h6"
        color="dgray"
        fontStyle="semi"
      >
        Barangay
      </ThemeText>

      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
        {data?.barangay?.toUpperCase()}
      </ThemeText>
        </>
      )}

     {data.truck_company && (
      <>
        <ThemeText
        style={{ marginTop: 10 }}
        type="h6"
        color="dgray"
        fontStyle="semi"
      >
        Truck Company
      </ThemeText>

      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
        {data?.truck_company?.toUpperCase()}
      </ThemeText>
      </>
     )}

      <ThemeText
        style={{ marginTop: 10 }}
        type="h6"
        color="dgray"
        fontStyle="semi"
      >
        Email
      </ThemeText>

      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
        {data?.email}
      </ThemeText>

      {data?.assigned_truck && (
        <>
         <ThemeText
        style={{ marginTop: 10 }}
        type="h6"
        color="dgray"
        fontStyle="semi"
      >
        Assigned Truck 
      </ThemeText>

      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
        {data?.assigned_truck?.toUpperCase() || "No assigned truck"}
      </ThemeText>
        </>
      )}

      <ThemeText
        style={{ marginTop: 10 }}
        type="h6"
        color="dgray"
        fontStyle="semi"
      >
        Emergency Contact
      </ThemeText>

      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
        {data?.emergency_no?.toUpperCase()}
      </ThemeText>
      <ThemeText
        type="h6"
        color="lgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
        {data?.emergency_email}
      </ThemeText>

      {data?.assigned_route?.length > 0 && (
        <>
         <ThemeText
        style={{ marginTop: 10 }}
        type="h6"
        color="dgray"
        fontStyle="semi"
      >
        Assigned Route
      </ThemeText>

      {data?.assigned_route?.map((item: any, index: number) => (
        <ThemeText
          key={index}
          type="h6"
          color="lgray"
          fontStyle="semi"
          style={{ marginTop: 5 }}
        >
          {item.name}
        </ThemeText>
      )) ||  <ThemeText
        type="h6"
        color="lgray"
        fontStyle="semi"
        style={{ marginTop: 5 }}
      >
       No assigned route
      </ThemeText>}
        </>
      )}
    </>
  );
}
