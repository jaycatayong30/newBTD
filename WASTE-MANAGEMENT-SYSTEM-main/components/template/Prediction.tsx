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
    paddingHorizontal: 60,
  },
  bgImage: {
    width: "70%",
    height: "10%",
    alignSelf: "center",
    marginBottom: 10,
  },
  h1: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
  },
  h2: {
    fontSize: 10,
    marginBottom: 8,
  },
  barangayBox: {
    border: "1px solid #ccc",
    borderRadius: 4,
    padding: 8,
    marginTop: 10,
  },
  barangayName: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
  },
  barangayText: {
    fontSize: 9,
    color: "#444",
    marginBottom: 2,
     width: "48%",  
  },
  grid : {
      flexDirection: "row",    
    flexWrap: "wrap",           
    justifyContent: "space-between",
  },

    
});

const Prediction = ({ prediction, barangayPredictions }: any) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Image src="/logo1.png" style={styles.bgImage} />

        <View>
          <Text style={styles.h1}>Next Month Waste Prediction</Text>

          <Text style={styles.h2}>
            Prediction: {prediction.prediction} tons
          </Text>
          <Text style={styles.h2}>
            Overall Accuracy:{" "}
            {prediction.accuracy
              ? `${(parseFloat(prediction.accuracy) * 100).toFixed(1)}%`
              : "N/A"}
          </Text>
          <Text style={styles.h2}>Description: {prediction.description}</Text>
          <Text style={styles.h2}>
            Optimization Suggestions: {prediction.optimization}
          </Text>

          <Text style={[styles.h1, { marginTop: 20 }]}>
            Barangay Predictions Summary
          </Text>

          <View style={styles.grid}>
            {barangayPredictions?.map((b: any, index: number) => (
              <Text key={index} style={styles.barangayText}>
                • {b.name.replace("Barangay", " ")}: {b.predictedTons.toFixed(2)} tons (
                {(b.accuracy * 100).toFixed(1)}% accuracy)
              </Text>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default Prediction;
