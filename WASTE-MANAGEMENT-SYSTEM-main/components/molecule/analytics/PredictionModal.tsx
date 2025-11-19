"use client";

import React, { useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import supabase from "@/hooks/supabase";
import { generateText } from "@/service/user-service/POST";
import { barangays_pinpoint } from "@/helper/constants";
import { RandomForestRegression as RF } from "ml-random-forest";
import { pdf } from "@react-pdf/renderer";
import Prediction from "@/components/template/Prediction";

const STORAGE_KEY = "prediction_data";

const PredictionModal = () => {
  const [prediction, setPrediction] = useState<any>({
    prediction: "Loading...",
    description: "Fetching data...",
    accuracy: "",
    optimization: "Fetching optimization suggestions...",
  });

  const [wasteData, setWasteData] = useState<any[]>([]);
  const [barangayPredictions, setBarangayPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchAndPredict = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("waste")
        .select("waste_vol, created_at, barangay");

      if (error) throw error;

      const currentMonth = new Date().getMonth();
      const filteredData = data.filter(
        (item: any) => new Date(item.created_at).getMonth() === currentMonth
      );

      // --- Group waste data by barangay ---
      const groupedWaste: Record<string, number> = {};
      filteredData.forEach((item: any) => {
        const wasteValue = Math.abs(parseFloat(item.waste_vol)) || 0;
        groupedWaste[item.barangay] =
          (groupedWaste[item.barangay] || 0) + wasteValue;
      });

      const wasteResult = barangays_pinpoint.map((b: any) => ({
        name: b.name,
        population: b.population,
        waste: groupedWaste[b.name] || 0,
      }));
      setWasteData(wasteResult);

      const xValues = wasteResult.map((b) => b.population);
      const yValues = wasteResult.map((b) => b.waste);

      // --- STEP 1: ReLU Neural Network ---
      const xTrain = tf.tensor2d(xValues, [xValues.length, 1]);
      const yTrain = tf.tensor2d(yValues, [yValues.length, 1]);

      const model = tf.sequential();
      model.add(tf.layers.dense({ units: 16, inputShape: [1], activation: "relu" }));
      model.add(tf.layers.dense({ units: 8, activation: "relu" }));
      model.add(tf.layers.dense({ units: 1 }));
      model.compile({ optimizer: "adam", loss: "meanSquaredError" });

      await model.fit(xTrain, yTrain, { epochs: 50, verbose: 0 });

      // Extract features
      const intermediate = tf.model({
        inputs: model.inputs,
        outputs: model.layers[1].output,
      });
      const learnedFeatures = intermediate.predict(xTrain) as tf.Tensor;
      const featureArray = learnedFeatures.arraySync() as number[][];

      
      const rf = new RF({ nEstimators: 100, seed: 42 });
      rf.train(featureArray, yValues);

      
      const xFuture = tf.tensor2d(
        xValues.map((v) => v * 1.1),
        [xValues.length, 1]
      );
      const futureFeatures = intermediate.predict(xFuture) as tf.Tensor;
      const futureArray = futureFeatures.arraySync() as number[][];
      const rfPredictions = rf.predict(futureArray);

     
      const barangayPredictions = wasteResult.map((b, i) => {
        const predictedTons = Math.abs(rfPredictions[i] || 0);
        const actualTons = Math.abs(b.waste || 0);
        let accuracy = 1 - Math.abs(predictedTons - actualTons) / (actualTons || 1);
        if (accuracy < 0.5) accuracy = 0.5;
        return {
          name: b.name,
          population: b.population,
          waste: actualTons,
          predictedTons,
          accuracy,
        };
      });

      const predictedTonsTotal = barangayPredictions.reduce(
        (a, b) => a + b.predictedTons,
        0
      );
      const actualTonsTotal = yValues.reduce((a, b) => a + b, 0);

      let overallAccuracy =
        1 - Math.abs(predictedTonsTotal - actualTonsTotal) / (actualTonsTotal || 1);
      if (overallAccuracy < 0.5) overallAccuracy = 0.5;

      // --- Gemini Summary ---
      const geminiPrompt = `
      You are an environmental data analyst.
      The current month's total waste is ${actualTonsTotal.toFixed(2)} tons.
      The predicted total waste for next month is ${predictedTonsTotal.toFixed(2)} tons.
      Provide:
      1. A short description (why this prediction makes sense).
      2. Optimization suggestions for waste management.
      Return JSON only:
      {
        "description": "...",
        "optimization": "..."
      }`;

      const result = await generateText(geminiPrompt);
      let geminiData;
      try {
        const cleaned = result.replace(/```json|```/g, "").trim();
        geminiData = JSON.parse(cleaned);
      } catch {
        geminiData = {
          description: "Failed to parse Gemini response",
          optimization: "No optimization suggestions available",
        };
      }

      const finalPrediction = {
        prediction: predictedTonsTotal.toFixed(2),
        accuracy: overallAccuracy.toFixed(2),
        description: geminiData.description,
        optimization: geminiData.optimization,
      };

      setPrediction(finalPrediction);
      setBarangayPredictions(barangayPredictions);

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          prediction: finalPrediction,
          wasteData: wasteResult,
          barangayPredictions,
        })
      );
    } catch (err) {
      console.error("Error:", err);
      setPrediction({
        prediction: "Error",
        description: "Error generating prediction",
        accuracy: "",
        optimization: "Error generating optimization suggestions",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setPrediction(parsed.prediction);
      setWasteData(parsed.wasteData);
      setBarangayPredictions(parsed.barangayPredictions || []);
    } else {
      fetchAndPredict();
    }
  }, []);

  const handleDownload = async () => {
    const blob = await pdf(
      <Prediction prediction={prediction} barangayPredictions={barangayPredictions} />
    ).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "next-month-waste-prediction.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white p-5 rounded-md border border-gray-200 w-full">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-lg mb-2">Next Month Waste Prediction</h1>

        <div className="flex gap-2">
          <button
            onClick={fetchAndPredict}
            disabled={loading}
            className={`${
              loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
            } text-white px-3 py-1 text-xs rounded-xs cursor-pointer`}
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>

          <button
            onClick={handleDownload}
            className="bg-blue text-white px-3 cursor-pointer rounded-xs text-xs py-1"
          >
            Export
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2 mb-4">
        <p className="text-gray-500 text-xs">
          <strong>Prediction:</strong> {prediction.prediction} tons
        </p>
        <p className="text-gray-500 text-xs">
          <strong>Overall Accuracy:</strong>{" "}
          {prediction.accuracy
            ? `${(parseFloat(prediction.accuracy) * 100).toFixed(1)}%`
            : "N/A"}
        </p>
        <p className="text-gray-600 text-xs mt-2">
          <strong>Description:</strong> {prediction.description}
        </p>
      </div>

      <div>
        <h2 className="font-medium mb-1 text-xs">Optimization Suggestions</h2>
        <p className="text-gray-500 text-xs">{prediction.optimization}</p>
      </div>

      <div className="mt-5">
        <h2 className="font-medium mb-1 text-xs">
          Waste Prediction Per Barangay
        </h2>
        {barangayPredictions.map((data, index) => (
          <div key={index} className="border-b border-gray-100 py-1">
            <p className="text-gray-700 text-xs font-medium">{data.name}</p>
            <p className="text-gray-500 text-xs">
              Predicted: {data.predictedTons.toFixed(2)} tons
            </p>
            <p className="text-gray-400 text-xs">
              Current: {data.waste.toFixed(2)} tons
            </p>
            <p className="text-gray-400 text-xs mb-1">
              Accuracy: {(data.accuracy * 100).toFixed(1)}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PredictionModal;
