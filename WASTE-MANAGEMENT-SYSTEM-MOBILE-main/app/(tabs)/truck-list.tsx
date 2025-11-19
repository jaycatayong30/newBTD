import { View, ScrollView, StyleSheet, RefreshControl } from "react-native";
import ThemeText from "@/components/ThemeText";
import ThemeView from "@/components/ThemeView";
import TruckListCard from "@/components/cards/TruckListCard";
import ThemeInput from "@/components/ThemeInput";
import SubmitFeedback from "@/components/modal/SubmitFeedback"
import { useCallback, useEffect, useState } from "react";
import { submitFeedback, useAtom } from "@/hooks/atoms";
import supabase from "@/hooks/supabase";
export default function TruckList() {
  const [trucks, setTrucks] = useState<any>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [open] = useAtom(submitFeedback);
  const [search, setSearch] = useState({
    search: "",
  });


 
  const GET = async () => {
    const { data, error } = await supabase.from("trucks")
    .select("*")
     

    if (error) {
      console.log(error);
    }

    setTrucks(data);
  };

  useEffect(() => {
    GET();
  }, []);

const onRefresh = useCallback(async () => {
  setRefreshing(true);
  await GET();
  setRefreshing(false);
}, []);


 
  return (
    <View style={{ flex: 1, height: "100%" }}>
      <ThemeView style={{ paddingBottom: 20 }}>
        <View
          style={{
            width: "100%",
          }}
        >
          <ThemeText
            type="h2"
            color="dgray"
            fontStyle="medium"
            style={{ textAlign: "left", width: "100%" }}
          >
            Inspect Truck
          </ThemeText>
          <ThemeText
            type="h7"
            color="lgray"
            fontStyle="medium"
            style={{ textAlign: "left", width: "90%" }}
          >
            Monitor truck status and performance based on real-time data and
            schedule
          </ThemeText>
        </View>

        <ThemeInput
          placeholder="Search Truck"
          style={{ marginTop: 8, fontSize: 12 }}
          onChangeValue={setSearch}
          name="search"
          value={search.search}
        />

        <View style={{ width: "100%", height: "87%" }}>
          <ScrollView
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 5 }}
          >
            {trucks?.filter((item: any) => 
            item.truck_model?.toLowerCase()?.includes(search.search) ).map((truck: any) => {
              return <TruckListCard isRefresh={refreshing} key={truck.id} data={truck} />;
            })}
          </ScrollView>
        </View>

         
      </ThemeView>
     {open && <SubmitFeedback />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 2,
    marginTop: 5,

    fontFamily: "regular",
    width: "100%",
    flex: 1,
  },
});
