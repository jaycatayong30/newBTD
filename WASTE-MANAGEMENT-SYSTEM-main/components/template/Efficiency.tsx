"use client";

import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";
import { barangays_pinpoint } from "@/helper/constants";

Font.register({
  family: "Helvetica-Bold",
  fonts: [{ src: "https://fonts.gstatic.com/s/helvetica/v6/helvetica.ttf" }],
});

const styles = StyleSheet.create({
  page: {
    fontSize: 8,
    fontFamily: "Helvetica",
    paddingHorizontal: 40,
    paddingTop: 20,
  },
  header: {
    textAlign: "center",
    marginBottom: 10,
  },
  logo: {
    width: "50%",
    height: "8%",
    alignSelf: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f0f0f0",
    borderBottom: "1px solid #ccc",
    paddingVertical: 4,
  },
  tableRow: {
    flexDirection: "row",
    borderBottom: "0.5px solid #eee",
    paddingVertical: 4,
  },
  tableCell: {
    flex: 1,
    textAlign: "center",
  },
  barangayName: {
    flex: 2,
    textAlign: "left",
    paddingLeft: 6,
  },
  badge: {
    borderRadius: 8,
    textAlign: "center",
    fontSize: 7,
    paddingVertical: 2,
    paddingHorizontal: 3,
    marginHorizontal: "auto",
    width: "60%",
  },
  footer: {
    marginTop: 12,
    textAlign: "center",
    fontSize: 8,
    color: "#888",
  },
});

const getEfficiencyBadge = (efficiency: number) => {
  const val = parseFloat(efficiency.toFixed(2));
  if (val >= 20)
    return { label: "High", color: "#ff4d4d", bg: "#ffcccc", border: "#ff4d4d" };
  else if (val >= 15)
    return { label: "Medium", color: "#ff9900", bg: "#ffe6cc", border: "#ff9900" };
  else if (val >= 12)
    return { label: "Low", color: "#33cc33", bg: "#ccffcc", border: "#33cc33" };
  else
    return { label: "Very Low", color: "#666666", bg: "#e6e6e6", border: "#666666" };
};

const Efficiency = ({ wasteData }: any) => {
  

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Image src="/logo1.png" style={styles.logo} />
        <Text style={styles.title}>Barangay Efficiency Report</Text>

      
        <View style={styles.tableHeader}>
          <Text style={[styles.barangayName, { fontWeight: "bold" }]}>
            Barangay
          </Text>
          <Text style={[styles.tableCell, { fontWeight: "bold" }]}>Total Waste (kg)</Text>
          <Text style={[styles.tableCell, { fontWeight: "bold" }]}>Population</Text>
          <Text style={[styles.tableCell, { fontWeight: "bold" }]}>Efficiency</Text>
          <Text style={[styles.tableCell, { fontWeight: "bold" }]}>Level</Text>
        </View>

     
        {Array.isArray(wasteData) &&
  wasteData.map((b: any, index: number) => {
    const badge = getEfficiencyBadge(parseFloat(b.efficiency));

    return (
      <View key={index} style={styles.tableRow}>
        <Text style={styles.barangayName}>{b.name.replace("Barangay", "")}</Text>
        <Text style={styles.tableCell}>{b.totalWaste}</Text>
        <Text style={styles.tableCell}>{b.population.toLocaleString()}</Text>
        <Text style={styles.tableCell}>{b.efficiency}</Text>
        <Text
          style={[
            styles.badge,
            {
              color: badge.color,
              backgroundColor: badge.bg,
              borderColor: badge.border,
              borderWidth: 0.5,
              width: "15%",
            },
          ]}
        >
          {badge.label}
        </Text>
      </View>
    );
  })}

       
      </Page>
    </Document>
  );
};

export default Efficiency;
