import React, {   useState } from 'react'
import { View,ScrollView,StyleSheet } from 'react-native'
import ThemeInput from '../ThemeInput'
import TruckReportCard from '../cards/TruckReportCard'
 
const TruckReportList = ({data} : any) => {
  const [search, setSearch] = useState({
    search: "",
  });

 
   
  

  return (
    <View style={{ width: "100%", marginTop: 5, height: "87%" }}>

  <ThemeInput
        placeholder="Search Truck"
        name={"search"}
        onChangeValue={setSearch}
        value={search.search}
        style={{ marginTop: 8, fontSize: 12 }}
      />
           <ScrollView
             style={styles.container}
             contentContainerStyle={{ padding: 1, paddingBottom: 10 }}>
             {data?.filter((item : any)=> item.truck?.toLowerCase().includes(search.search)).map((item: any, index: number) => (
               <TruckReportCard key={index} data={item} />
             ))}
           </ScrollView>
         </View>
  )
}

export default TruckReportList


const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f9fafb",
    borderRadius: 5,
    padding: 1,
    marginTop: 5,
   
    fontFamily: "regular",
    width: "100%",
    flex: 1,
  },
});
