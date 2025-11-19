import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function StartButton( {navFunction, currentRoute, pauseFunction, completedFunction} : any ) {


    return (
        <View  style={style.container}>
          
              <TouchableOpacity onPress={pauseFunction} style={[style.button2,{backgroundColor : "#1c4fd4"}]}>
                <MaterialCommunityIcons name="pause" size={24} color="white" />
            </TouchableOpacity>

             <TouchableOpacity onPress={completedFunction} style={[style.button2,{backgroundColor : "#0f9d57"}]}>
                <MaterialCommunityIcons name="check" size={24} color="white" />
            </TouchableOpacity>

            
        
            <TouchableOpacity onPress={navFunction} style={style.button1}>
                <Text style={style.font}>Get Direction</Text>
                 <Text style={style.font2}>{currentRoute}</Text>
            </TouchableOpacity>
        </View>
    );
}

const style = StyleSheet.create({
 container : {
    position: "absolute",
    width: "95%",
    height: "5.5%",
    zIndex: 4,
    bottom: 17,
    left: 10,
    right: 10,
    flexDirection: "row", 
    gap     : 5,
    justifyContent : "center"
 },

 button1 : {
    width: "68%",
    height: "100%",
    backgroundColor: "#ea580c",
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
 },

  button2 : {
    width: "13%",
    height: "100%",
    backgroundColor: "#ea580c",
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
 },

 font : {
    color: "white",
    fontSize: 12,
    fontFamily : "regular"
 },
  font2 : {
    color: "white",
    fontSize: 10,
    fontFamily : "regular",
 }
});