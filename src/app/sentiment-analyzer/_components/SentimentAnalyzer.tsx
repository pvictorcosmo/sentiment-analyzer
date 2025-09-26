"use client";
import { useEffect, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import { useSentimentAnalyzer } from "../_hooks/useSentimentAnalyzer";

export default function SentimentAnalyzer() {
  const [input, setInput] = useState("");
  const { sentiment, analyzeText, loading } = useSentimentAnalyzer();

  function getSentimentStyle(sentiment: string) {
    switch (sentiment) {
      case "positive":
        return "bg-green-50 text-green-800 border-green-200";
      case "negative":
        return "bg-red-50 text-red-800 border-red-200";
      default:
        return "bg-gray-50 text-gray-800 border-gray-200";
    }
  }
function getButtonStyle(sentiment: string) {
  switch (sentiment) {
    case "positive":
      return "bg-green-50 border-green-500 text-green-500 bg-white hover:bg-green-500 hover:text-white active:bg-green-700 active:text-white";
    case "negative":
      return "bg-red-50 border-red-500 text-red-500 bg-white hover:bg-red-500 hover:text-white active:bg-red-700 active:text-white";
    default:
      return "border-blue-500 text-blue-500 bg-white hover:bg-blue-500 hover:text-white active:bg-blue-700 active:text-white";
  }
}
  return (
    <div className="bg-gray-100 flex items-center justify-center p-6">
      {loading ? (
        <p className="text-xl font-medium">Carregando modelo...</p>
      ) : (
        <div
          className={`w-full max-w-lg p-10 rounded-3xl shadow-xl border transition-colors ${getSentimentStyle(
            sentiment
          )}`}
        >
          <h1 className="text-3xl font-bold mb-10 text-center">
            Analisador de Sentimento
          </h1>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full p-5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent mb-8 transition"
            rows={6}
            placeholder="Digite seu texto aqui..."
          />

          <button
            onClick={() => analyzeText(input)}
            className={`w-full py-4 font-semibold rounded-xl shadow-md border-2 transform transition cursor-pointer ${getButtonStyle(sentiment)}`}
          >
            Analisar
          </button>

          <p className="mt-8 text-center text-xl font-medium">
            Resultado: <strong>{sentiment}</strong>
          </p>
        </div>
      )}
    </div>
  
  );
}
