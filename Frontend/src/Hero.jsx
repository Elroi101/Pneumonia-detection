import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaPlayCircle, FaHeartbeat } from "react-icons/fa";

function Hero() {
  const navigate = useNavigate();
  console.log("Hero rendered");

  const handleTryItNow = () => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      navigate("/signin");
    }
  };

  const handleSeeHowItWorks = () => {
    console.log("See How It Works clicked");
    const howItWorksSection = document.getElementById("how-it-works");
    if (howItWorksSection) {
      howItWorksSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      <div
        id="home"
        className="relative bg-gradient-to-br from-sky-900 via-sky-800 to-sky-600 text-white overflow-hidden pt-4"
      >
        {/* Rest of your component stays the same */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-6 animate-fade-in">
              {/* Badge */}
              <div className="inline-flex items-center bg-sky-500/30 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-semibold">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                AI-Powered Medical Imaging
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Detect Pneumonia Faster with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                  Deep Learning
                </span>
              </h1>

              {/* Paragraph */}
              <p className="text-lg md:text-xl text-sky-100 leading-relaxed">
                Our advanced convolutional neural network analyzes chest X-rays
                in seconds, highlighting potential pneumonia indicators with 94%
                sensitivity. Built for healthcare providers in underserved
                communities, we're making rapid preliminary screening accessible
                anywhere, anytime.
              </p>

              {/* Benefits Pills */}
              <div className="flex flex-wrap gap-3">
                {[
                  "94% Accuracy",
                  "2.5s Analysis",
                  "HIPAA Compliant",
                  "Free for Clinics",
                ].map((item, idx) => (
                  <span
                    key={idx}
                    className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-white/20"
                  >
                    ✓ {item}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={handleTryItNow} // ✅ Fixed
                  className="group bg-white text-blue-900 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl flex items-center"
                >
                  Try It Now
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={handleSeeHowItWorks}
                  className="group border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-all flex items-center"
                >
                  <FaPlayCircle className="mr-2" />
                  See How It Works
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-4 text-sm text-sky-200 pt-4">
                <span>✨ Trusted by 500+ clinics</span>
                <span>•</span>
                <span>🏥 Used in 15 countries</span>
                <span>•</span>
                <span>📊 100K+ X-rays analyzed</span>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative animate-slide-up">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
                <img
                  src="pexels-shvetsa-4225923.jpg"
                  alt="Chest X-ray preview"
                  className="w-full h-auto"
                />
              </div>
              {/* Floating Stats Cards */}
              <div className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 shadow-xl">
                <div className="text-sm font-semibold">Analysis Time</div>
                <div className="text-2xl font-bold">
                  2.5<span className="text-xs ml-1">sec</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 shadow-xl">
                <div className="text-sm font-semibold">Accuracy</div>
                <div className="text-2xl font-bold text-green-400">94%</div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-sky-500/30 rounded-full blur-3xl"></div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
            <div className="w-10 h-16 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center p-2 bg-sky-100 rounded-full mb-6">
            <FaHeartbeat className="text-sky-600 text-xl mx-2" />
            <span className="text-sky-800 font-semibold px-2">Our Mission</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Democratizing Access to Rapid Pneumonia Diagnosis
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            We're building AI tools to help healthcare providers worldwide make
            faster, more informed decisions, especially in underserved
            communities where access to expert radiologists is limited.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
