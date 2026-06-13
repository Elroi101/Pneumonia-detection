// Dashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaXRay, FaMicroscope, FaUpload, FaSignOutAlt } from "react-icons/fa";

const Dashboard = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail") || "User";

  const handleSignOut = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userEmail");
    navigate("/signin");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <FaXRay className="text-blue-600 text-2xl" />
              <span className="font-bold text-gray-800">PneumoDetect</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{userEmail}</span>
              <button
                onClick={handleSignOut}
                className="flex items-center space-x-2 text-red-600 hover:text-red-700"
              >
                <FaSignOutAlt />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Pneumonia Detection Dashboard
        </h1>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* New Prediction Card */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
            <FaMicroscope className="text-4xl mb-4 opacity-80" />
            <h2 className="text-xl font-semibold mb-2">New Analysis</h2>
            <p className="text-blue-100 mb-4">
              Upload a chest X-ray for immediate AI analysis
            </p>
            <button
              onClick={() => navigate("/predict")} // Navigate to prediction page
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Start Analysis
            </button>
          </div>

          {/* History Card */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <FaUpload className="text-3xl text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Recent Analyses
            </h2>
            <p className="text-gray-600 mb-4">
              View your previous X-ray analyses
            </p>
            <button className="text-blue-600 font-semibold hover:text-blue-700">
              View History →
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 rounded-xl p-6">
          <h3 className="font-semibold text-gray-800 mb-2">How to use:</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-1">
            <li>Click "Start Analysis" to begin a new X-ray analysis</li>
            <li>Upload a chest X-ray image (JPEG, PNG, or DICOM format)</li>
            <li>Results will be available within seconds</li>
            <li>All analyses are saved to your history for future reference</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
