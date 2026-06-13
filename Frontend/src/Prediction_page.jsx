// PredictionPage.jsx (fixed upload section)
import React, { useState, useRef } from "react";
import axios from "axios";
import {
  FaUpload,
  FaXRay,
  FaMicroscope,
  FaCheckCircle,
  FaExclamationTriangle,
  FaFileMedical,
  FaInfoCircle,
  FaHistory,
} from "react-icons/fa";
import { MdHealthAndSafety } from "react-icons/md";

// Configure axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8000",
  timeout: 30000,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

const PredictionPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const [recentPredictions, setRecentPredictions] = useState([]);
  const fileInputRef = useRef(null);

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      processFile(file);
    }
  };

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  // Process selected file
  const processFile = (file) => {
    if (file && file.type.startsWith("image/")) {
      // Check file size (10MB limit)
      if (file.size > 10 * 1024 * 1024) {
        setError("File size exceeds 10MB limit");
        return;
      }

      setSelectedFile(file);
      setError("");

      // Create preview URL
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      // Clear previous prediction
      setPrediction(null);
    } else {
      setError("Please select a valid image file (JPEG, PNG, etc.)");
    }
  };

  // Submit image for prediction
  const handleSubmit = async () => {
    if (!selectedFile) {
      setError("Please select an image first");
      return;
    }

    setIsLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await api.post("/predict", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          console.log(`Upload Progress: ${percentCompleted}%`);
        },
      });

      if (response.data) {
        setPrediction(response.data);

        setRecentPredictions((prev) => [
          {
            id: Date.now(),
            filename: selectedFile.name,
            result: response.data,
            timestamp: new Date().toLocaleString(),
          },
          ...prev.slice(0, 4),
        ]);
      }
    } catch (err) {
      if (err.code === "ECONNABORTED") {
        setError("Request timeout. Please try again.");
      } else if (err.response) {
        setError(
          err.response.data?.detail || "Server error. Please try again.",
        );
      } else if (err.request) {
        setError(
          "Cannot connect to server. Please check if backend is running.",
        );
      } else {
        setError("Failed to get prediction. Please try again.");
      }
      console.error("Prediction error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Clear selection
  const handleClear = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setPrediction(null);
    setError("");
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Trigger file input click
  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white/10 p-2 rounded-lg">
                <FaXRay className="text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  Pneumonia Detection System
                </h1>
                <p className="text-blue-100 text-sm">
                  AI-Powered Chest X-Ray Analysis
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm bg-white/10 px-4 py-2 rounded-lg">
              <MdHealthAndSafety className="text-lg" />
              <span>Clinical Decision Support Tool</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Upload Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
                <h2 className="text-lg font-semibold text-white flex items-center">
                  <FaUpload className="mr-2" />
                  Upload Chest X-Ray Image
                </h2>
              </div>

              <div className="p-6">
                {/* Drag & Drop Zone */}
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                    dragActive
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-blue-400"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                    ref={fileInputRef}
                  />

                  {!previewUrl ? (
                    // Show upload interface when no file is selected
                    <div>
                      <FaFileMedical className="mx-auto text-5xl text-gray-400 mb-4" />
                      <p className="text-lg font-medium text-gray-700 mb-2">
                        Drag & drop or{" "}
                        <button
                          onClick={handleBrowseClick}
                          className="text-blue-600 hover:text-blue-700 font-semibold focus:outline-none"
                        >
                          browse
                        </button>
                      </p>
                      <p className="text-sm text-gray-500">
                        Supports: JPEG, PNG, DICOM (Max 10MB)
                      </p>
                    </div>
                  ) : (
                    // Show preview when file is selected
                    <div className="relative">
                      <img
                        src={previewUrl}
                        alt="X-ray preview"
                        className="max-h-96 mx-auto rounded-lg shadow-lg"
                      />
                      <button
                        onClick={handleClear}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                      >
                        ×
                      </button>
                      <button
                        onClick={handleBrowseClick}
                        className="absolute bottom-2 right-2 bg-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-600 transition"
                      >
                        Change
                      </button>
                    </div>
                  )}
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mt-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg flex items-center">
                    <FaExclamationTriangle className="mr-2" />
                    {error}
                  </div>
                )}

                {/* Action Buttons */}
                {selectedFile && (
                  <div className="mt-6 flex gap-4">
                    <button
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className={`flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold
                        ${isLoading ? "opacity-75 cursor-not-allowed" : "hover:bg-blue-700"} 
                        transition transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <svg
                            className="animate-spin h-5 w-5 mr-3"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Analyzing...
                        </div>
                      ) : (
                        "Analyze X-Ray"
                      )}
                    </button>
                    <button
                      onClick={handleClear}
                      className="px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Results Card */}
            {prediction && (
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in">
                <div className="bg-gradient-to-r from-green-600 to-green-500 px-6 py-4">
                  <h2 className="text-lg font-semibold text-white flex items-center">
                    <FaCheckCircle className="mr-2" />
                    Analysis Results
                  </h2>
                </div>

                <div className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Result Badge */}
                    <div
                      className={`p-6 rounded-xl text-center ${
                        prediction.class === "Positive"
                          ? "bg-red-50 border border-red-200"
                          : "bg-green-50 border border-green-200"
                      }`}
                    >
                      <div
                        className={`text-4xl mb-3 ${
                          prediction.class === "Positive"
                            ? "text-red-500"
                            : "text-green-500"
                        }`}
                      >
                        {prediction.class === "Positive" ? "⚠️" : "✅"}
                      </div>
                      <h3
                        className={`text-2xl font-bold mb-2 ${
                          prediction.class === "Positive"
                            ? "text-red-700"
                            : "text-green-700"
                        }`}
                      >
                        {prediction.class}
                      </h3>
                      <p className="text-gray-600">
                        {prediction.class === "Positive"
                          ? "Pneumonia indicators detected"
                          : "No pneumonia indicators detected"}
                      </p>
                    </div>

                    {/* Probability Gauge */}
                    <div className="bg-gray-50 rounded-xl p-6">
                      <h4 className="text-sm font-semibold text-gray-600 mb-3">
                        Confidence Score
                      </h4>
                      <div className="relative pt-1">
                        <div className="flex mb-2 items-center justify-between">
                          <div>
                            <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                              AI Confidence
                            </span>
                          </div>
                          <div className="text-right">
                            <span className="text-2xl font-bold text-blue-600">
                              {(prediction.probability * 100).toFixed(1)}%
                            </span>
                          </div>
                        </div>
                        <div className="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-gray-200">
                          <div
                            style={{
                              width: `${prediction.probability * 100}%`,
                            }}
                            className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                              prediction.probability > 0.7
                                ? "bg-red-500"
                                : prediction.probability > 0.3
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                            }`}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <p className="text-sm text-gray-600 flex items-start">
                      <FaInfoCircle className="text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong className="font-semibold">
                          Clinical Decision Support:
                        </strong>{" "}
                        This tool is for screening purposes only. All results
                        should be reviewed by a qualified healthcare
                        professional. Not for primary diagnosis.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Info & History */}
          <div className="lg:col-span-1 space-y-6">
            {/* Model Info Card */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-500 px-6 py-4">
                <h2 className="text-lg font-semibold text-white flex items-center">
                  <FaMicroscope className="mr-2" />
                  Model Information
                </h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Architecture</span>
                  <span className="font-semibold">MobileNetV2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Accuracy</span>
                  <span className="font-semibold text-green-600">94%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Sensitivity</span>
                  <span className="font-semibold text-green-600">92%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Specificity</span>
                  <span className="font-semibold text-green-600">95%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Image Size</span>
                  <span className="font-semibold">224x224</span>
                </div>
              </div>
            </div>

            {/* Recent Predictions */}
            {recentPredictions.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-gray-700 to-gray-600 px-6 py-4">
                  <h2 className="text-lg font-semibold text-white flex items-center">
                    <FaHistory className="mr-2" />
                    Recent Analyses
                  </h2>
                </div>
                <div className="divide-y">
                  {recentPredictions.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900 truncate max-w-[150px]">
                          {item.filename}
                        </span>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            item.result.class === "Positive"
                              ? "bg-red-100 text-red-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {item.result.class}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{item.timestamp}</span>
                        <span className="font-medium">
                          {(item.result.probability * 100).toFixed(1)}%
                          confidence
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500">
            ⚕️ For research and clinical decision support only. Not for primary
            diagnosis.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PredictionPage;
