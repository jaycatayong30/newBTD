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

// Font
Font.register({
  family: "Helvetica-Bold",
  fonts: [{ src: "https://fonts.gstatic.com/s/helvetica/v6/helvetica.ttf" }],
});

const styles = StyleSheet.create({
  page: {
    position: "relative",
    fontSize: 8,
    fontFamily: "Helvetica",
    width: "100%",
  },
  bgImage: {
    width: "65%",
    height: "10%",
    alignSelf: "center",
    marginBottom: 10,
  },
  table: {
    marginTop: 10,
    marginHorizontal: 25,
  },
  row: {
    flexDirection: "row",
    borderBottom: "0.5px solid #ccc",
  },
  cell: {
    padding: 3,
    borderRight: "0.5px solid #ccc",
    textAlign: "center",
  },
  headerCell: {
    backgroundColor: "#dbeafe",
    fontWeight: "bold",
  },
});

const columnWidths = [
  "20%", // Barangay
  "20%", // Population
  "20%", // Waste Volume
  "20%", // Per Capita
  "20%", // Reports
  "20%", // Efficiency
];

// Helper: check for Infinity or NaN
const safeNumber = (value: number) =>
  !isFinite(value) || isNaN(value) ? 0 : value;

const BrgPopulation = ({ wasteData }: any) => {
  const efficiencyDeterminer = (val: number) => {
    const correlation = parseFloat(val.toFixed(2));
    if (correlation >= 0.9) return "High";
    else if (correlation >= 0.7) return "Medium";
    else if (correlation >= 0.5) return "Low";
    else return "Very Low";
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.table}>
          <Image src="/logo1.png" style={styles.bgImage} />

          {/* Header */}
          <View style={[styles.row, styles.headerCell]}>
            <Text style={[styles.cell, { width: columnWidths[0] }]}>
              Barangay
            </Text>
            <Text style={[styles.cell, { width: columnWidths[1] }]}>
              Population 2025
            </Text>
            <Text style={[styles.cell, { width: columnWidths[2] }]}>
              Waste Volume (tons)
            </Text>
            <Text style={[styles.cell, { width: columnWidths[3] }]}>
              Per Capita
            </Text>
            <Text style={[styles.cell, { width: columnWidths[4] }]}>
              Reports
            </Text>
            <Text style={[styles.cell, { width: columnWidths[5] }]}>
              Efficiency
            </Text>
          </View>

          {/* Data Rows */}
          {barangays_pinpoint.map((b, i) => {
            const barangayData = wasteData.filter(
              (w: any) => w.barangay === b.name
            );

            const totalWaste =
              barangayData.reduce(
                (sum: number, w: any) => sum + parseFloat(w.waste_vol || 0),
                0
              ) / 1000; // convert to tons

            const reports = barangayData.length;

            const perCapita = safeNumber(b.population / totalWaste);
            const efficiency = efficiencyDeterminer(perCapita);

            return (
              <View style={styles.row} key={i}>
                <Text style={[styles.cell, { width: columnWidths[0] }]}>
                  {b.name.replace("Barangay", "")}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[1] }]}>
                  {b.population.toLocaleString()}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[2] }]}>
                  {safeNumber(totalWaste).toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[3] }]}>
                  {perCapita.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[4] }]}>
                  {reports}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[5] }]}>
                  {efficiency}
                </Text>
              </View>
            );
          })}
        </View>
      </Page>
    </Document>
  );
};

export default BrgPopulation;
