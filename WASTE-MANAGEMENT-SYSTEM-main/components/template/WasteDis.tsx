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
    height: "18%",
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

// Utility to ensure safe number output
const safeNumber = (value: number) => {
  return !isFinite(value) || isNaN(value) ? 0 : value;
};

// Months list
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WasteDis = ({ wasteData }: any) => {
  const calculateTotal = (arr: any, key: any) => {
    if (!arr || arr.length === 0) return 0;
    const total = arr.reduce((sum: number, waste: any) => {
      const val = Number(waste[key]) || 0;
      return sum + val;
    }, 0);
    return safeNumber(total);
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.table}>
          <Image src="/logo1.png" style={styles.bgImage} />

          {/* Header Row */}
          <View style={[styles.row, styles.headerCell]}>
            <Text style={[styles.cell, { width: "20%" }]}>Month</Text>
            <Text style={[styles.cell, { width: "13%" }]}>Organic</Text>
            <Text style={[styles.cell, { width: "13%" }]}>Residual</Text>
            <Text style={[styles.cell, { width: "13%" }]}>Recyclable</Text>
            <Text style={[styles.cell, { width: "13%" }]}>Hazardous</Text>
            <Text style={[styles.cell, { width: "13%" }]}>Electronic</Text>
            <Text style={[styles.cell, { width: "13%" }]}>Non-Recyclable</Text>
          </View>

          {/* Data Rows */}
          {months.map((month, i) => {
            const monthData = wasteData?.[month] || [];

            return (
              <View style={styles.row} key={i}>
                <Text style={[styles.cell, { width: "20%" }]}>{month}</Text>
                <Text style={[styles.cell, { width: "13%" }]}>
                  {safeNumber(calculateTotal(monthData, "organic")).toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: "13%" }]}>
                  {safeNumber(calculateTotal(monthData, "residual")).toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: "13%" }]}>
                  {safeNumber(calculateTotal(monthData, "recyclable")).toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: "13%" }]}>
                  {safeNumber(calculateTotal(monthData, "hazardous")).toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: "13%" }]}>
                  {safeNumber(calculateTotal(monthData, "electronic")).toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: "13%" }]}>
                  {safeNumber(calculateTotal(monthData, "non_recyclable")).toFixed(2)}
                </Text>
              </View>
            );
          })}
        </View>
      </Page>
    </Document>
  );
};

export default WasteDis;
