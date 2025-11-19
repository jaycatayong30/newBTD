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
    height: "15%",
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
  "20%", // Month
  "20%", // Waste Volume
  "20%", // Daily Average Waste
  "20%", // Daily Average Trips
  "20%", // Monthly Trips
];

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

// Utility: get total days in a month
const getDaysInMonth = (monthIndex: number, year: number) => {
  return new Date(year, monthIndex + 1, 0).getDate();
};

// Utility: safely handle Infinity or NaN
const safeNumber = (value: number) =>
  !isFinite(value) || isNaN(value) ? 0 : value;

const AverageWaste = ({ wasteData }: any) => {
  const currentYear = new Date().getFullYear();

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.table}>
          <Image src="/logo1.png" style={styles.bgImage} />

          {/* Table Header */}
          <View style={[styles.row, styles.headerCell]}>
            <Text style={[styles.cell, { width: columnWidths[0] }]}>Month</Text>
            <Text style={[styles.cell, { width: columnWidths[1] }]}>
              Waste Volume (kg)
            </Text>
            <Text style={[styles.cell, { width: columnWidths[2] }]}>
              Daily Average Waste (kg)
            </Text>
            <Text style={[styles.cell, { width: columnWidths[3] }]}>
              Daily Average Trips
            </Text>
            <Text style={[styles.cell, { width: columnWidths[4] }]}>
              Monthly Trips
            </Text>
          </View>

          {/* Data Rows */}
          {months.map((month, i) => {
            // Filter by month using created_at
            const monthData = wasteData.filter(
              (w: any) => new Date(w.created_at).getMonth() === i
            );

            const totalWaste = monthData.reduce(
              (sum: number, w: any) => sum + parseFloat(w.waste_vol || 0),
              0
            );

            const totalTrips = monthData.length;
            const daysInMonth = getDaysInMonth(i, currentYear);

            const dailyAverageWaste = safeNumber(totalWaste / daysInMonth);
            const dailyAverageTrips = safeNumber(totalTrips / daysInMonth);

            return (
              <View style={styles.row} key={i}>
                <Text style={[styles.cell, { width: columnWidths[0] }]}>
                  {month}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[1] }]}>
                  {safeNumber(totalWaste).toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[2] }]}>
                  {dailyAverageWaste.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[3] }]}>
                  {dailyAverageTrips.toFixed(2)}
                </Text>
                <Text style={[styles.cell, { width: columnWidths[4] }]}>
                  {safeNumber(totalTrips)}
                </Text>
              </View>
            );
          })}
        </View>
      </Page>
    </Document>
  );
};

export default AverageWaste;
