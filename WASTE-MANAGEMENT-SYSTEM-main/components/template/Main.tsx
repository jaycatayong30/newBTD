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
  "10%", // Barangay
  "8%", // Population
  "8%", // Per Capita
  "8%", // Density
  "8%", // Daily SW (kg)
  "8%", // Daily SW (tons)
  "8%", // Daily SW (cu.m)
  "8%", // Yearly SW (kg)
  "8%", // Yearly SW (tons)
  "8%", // Yearly SW (cu.m)
  "8%", // % of Est SW Generated
  "8%", // Est SW (cu.m)
  "8%", // % INC/DEC
  "8%", // INC/DEC (cu.m)
];

 
const safeNumber = (value: number): number =>
  !isFinite(value) || isNaN(value) ? 0 : value;

const Main = ({ wasteData }: any) => {
  const getBarangayWaste = (barangayName: string) => {
    return wasteData
      .filter((w: any) => w.barangay === barangayName)
      .reduce((sum: any, w: any) => sum + parseFloat(w.waste_vol || 0), 0);
  };

  // Compute overall totals
  const totals = barangays_pinpoint.reduce(
    (acc, b) => {
      const totalWasteKg = getBarangayWaste(b.name);
      const yearlySWKg = safeNumber(totalWasteKg);
      const yearlySWTon = yearlySWKg / 1000;
      const yearlySWCUM = yearlySWTon * 1.3;

      acc.totalWasteKg += yearlySWKg;
      acc.totalWasteCUM += yearlySWCUM;
      return acc;
    },
    { totalWasteKg: 0, totalWasteCUM: 0 }
  );

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.table}>
          <Image src="/logo1.png" style={styles.bgImage} />

          {/* Header */}
          <View style={[styles.row, styles.headerCell]}>
            <Text style={[styles.cell, { width: columnWidths[0] }]}>Barangay</Text>
            <Text style={[styles.cell, { width: columnWidths[1] }]}>Population 2025</Text>
            <Text style={[styles.cell, { width: columnWidths[2] }]}>Per Capita (KG)</Text>
            <Text style={[styles.cell, { width: columnWidths[3] }]}>Density (ton)</Text>
            <Text style={[styles.cell, { width: columnWidths[4] }]}>Daily SW (kg)</Text>
            <Text style={[styles.cell, { width: columnWidths[5] }]}>Daily SW (tons)</Text>
            <Text style={[styles.cell, { width: columnWidths[6] }]}>Daily SW (CU.M)</Text>
            <Text style={[styles.cell, { width: columnWidths[7] }]}>Yearly SW (kg)</Text>
            <Text style={[styles.cell, { width: columnWidths[8] }]}>Yearly SW (tons)</Text>
            <Text style={[styles.cell, { width: columnWidths[9] }]}>Yearly SW (CU.M)</Text>
            <Text style={[styles.cell, { width: columnWidths[10] }]}>% Est SW Gen</Text>
            <Text style={[styles.cell, { width: columnWidths[11] }]}>Est SW (CU.M)</Text>
            <Text style={[styles.cell, { width: columnWidths[12] }]}>% INC/DEC</Text>
            <Text style={[styles.cell, { width: columnWidths[13] }]}>INC/DEC (CU.M)</Text>
          </View>

          {/* Data Rows */}
          {barangays_pinpoint.map((b, i) => {
            const totalWasteKg = safeNumber(getBarangayWaste(b.name));
            const perCapita = safeNumber(totalWasteKg / b.population);
            const dailySWKg = safeNumber(totalWasteKg / 365);
            const dailySWTon = safeNumber(dailySWKg / 1000);
            const dailySWCUM = safeNumber(dailySWTon * 1.3);
            const yearlySWKg = safeNumber(totalWasteKg);
            const yearlySWTon = safeNumber(yearlySWKg / 1000);
            const yearlySWCUM = safeNumber(yearlySWTon * 1.3);

            const percentage = safeNumber((yearlySWKg / totals.totalWasteKg) * 100);
            const estimatedCUM = safeNumber((percentage / 100) * totals.totalWasteCUM);

            const prevBarangay =
              i > 0
                ? safeNumber(getBarangayWaste(barangays_pinpoint[i - 1].name))
                : totalWasteKg;

            const prevCUM = safeNumber((prevBarangay / 1000) * 1.3);
            const incDecPercentage = safeNumber(
              ((yearlySWKg - prevBarangay) / prevBarangay) * 100
            );
            const incDecCUM = safeNumber(yearlySWCUM - prevCUM);

            return (
              <View style={styles.row} key={i}>
                <Text style={[styles.cell, { width: columnWidths[0] }]}>
                  {b.name.replace("Barangay", "")}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[1] }]}>
                  {b.population.toLocaleString()}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[2] }]}>
                  {perCapita.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[3] }]}>
                  {yearlySWTon.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[4] }]}>
                  {dailySWKg.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[5] }]}>
                  {dailySWTon.toFixed(3)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[6] }]}>
                  {dailySWCUM.toFixed(3)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[7] }]}>
                  {yearlySWKg.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[8] }]}>
                  {yearlySWTon.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[9] }]}>
                  {yearlySWCUM.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[10] }]}>
                  {percentage.toFixed(2)}%
                </Text>
                <Text style={[styles.cell, { width: columnWidths[11] }]}>
                  {estimatedCUM.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[12] }]}>
                  {incDecPercentage.toFixed(2)}%
                </Text>
                <Text style={[styles.cell, { width: columnWidths[13] }]}>
                  {incDecCUM.toFixed(2)}
                </Text>
              </View>
            );
          })}
        </View>
      </Page>
    </Document>
  );
};

export default Main;
