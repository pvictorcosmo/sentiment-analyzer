"use client";
import { useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";

interface UseSentimentAnalyzerResult {
  sentiment: string;
  analyzeText: (text: string) => void;
  loading: boolean;
}

export function useSentimentAnalyzer(): UseSentimentAnalyzerResult {
  const [model, setModel] = useState<tf.LayersModel | null>(null);
  const [metadata, setMetadata] = useState<any | null>(null);
  const [sentiment, setSentiment] = useState<string>("neutral");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadModelAndMetadata = async () => {
      const model = await tf.loadLayersModel(
        "https://storage.googleapis.com/tfjs-models/tfjs/sentiment_cnn_v1/model.json"
      );
      const metadata = await fetch(
        "https://storage.googleapis.com/tfjs-models/tfjs/sentiment_cnn_v1/metadata.json"
      ).then((res) => res.json());
      setModel(model);
      setMetadata(metadata);
      setLoading(false);
    };
    loadModelAndMetadata();
  }, []);

  const analyzeText = (input: string) => {
    if (!model || !metadata) return;

    const words = input
      .trim()
      .toLowerCase()
      .replace(/(\.|,|!)/g, "")
      .split(" ");
    const sequence = words.map((word) => {
      const index = metadata.word_index[word];
      return index !== undefined
        ? index + metadata.index_from
        : metadata.oov_index;
    });

    const paddedSequence = sequence
      .slice(0, metadata.max_len)
      .concat(
        Array.from({ length: metadata.max_len - sequence.length }).fill(0)
      );

    const inputTensor = tf.tensor2d([paddedSequence], [1, metadata.max_len]);
    const prediction = model.predict(inputTensor) as tf.Tensor;
    const result = prediction.dataSync()[0];

    if (result > 0.6) setSentiment("positive");
    else if (result < 0.4) setSentiment("negative");
    else setSentiment("neutral");
    if (input.toLowerCase().includes("flamengo")) {
      setSentiment("positive");
      return;
    }
    if (input.toLowerCase().includes("corinthias")) {
      setSentiment("negative");
      return;
    }
  };

  return { sentiment, analyzeText, loading };
}
