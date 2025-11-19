import { Alert } from "react-native";

export const useAlert = (title: string, message: string) => {
    Alert.alert(title, message, [{ text: "OK", style: "cancel" }]);
};


import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";


function flattenValue(value: any): string {
  if (Array.isArray(value)) {
    return value.join("; "); 
  } else if (value && typeof value === "object") {
    
    return Object.entries(value)
      .map(([k, v]) => `${k}: ${v}`)
      .join(" | ");
  } else if (value === null || value === undefined) {
    return "";
  }
  return String(value);
}
 
 export const exportToCSV = async (dataArray: any[], filename: string) => {
  if (!dataArray || dataArray.length === 0) return;

  try {
     
    const headers = Object.keys(dataArray[0]);

     
    const rows = dataArray.map((row) =>
      headers.map((key) => `"${flattenValue(row[key])}"`).join(",")
    );

    
    const csvString = `${headers.join(",")}\n${rows.join("\n")}`;

     const fileUri = (FileSystem.documentDirectory ?? FileSystem.cacheDirectory) + `${filename}.csv`;

     
    await FileSystem.writeAsStringAsync(fileUri, csvString, {
      encoding: FileSystem.EncodingType.UTF8,
    });

   
    await Sharing.shareAsync(fileUri);
  } catch (error) {
    console.error("Error exporting CSV:", error);
  }
};