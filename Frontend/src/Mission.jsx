import React from "react";

function Mission() {
  const stats = [
    {
      number: "2.5M",
      label: "Annual pneumonia deaths worldwide",
      color: "red",
    },
    { number: "672K", label: "Children under 5 affected", color: "orange" },
    { number: "30min", label: "Average diagnosis time", color: "green" },
    { number: "92%", label: "Our detection accuracy", color: "sky" },
  ];
  return (
    <div id="mission" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Problem Side */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-red-500">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-red-100 p-2 rounded-full mr-3">⚠️</span>
              The Challenge
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Pneumonia remains a leading cause of death globally, with delayed
              diagnosis contributing to severe complications. Many regions lack
              access to specialized radiologists, leaving communities
              vulnerable.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {stats.slice(0, 2).map((stat, idx) => (
                <div key={idx} className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Solution Side */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-green-500">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-green-100 p-2 rounded-full mr-3">💡</span>
              Our Solution
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our deep learning model analyzes chest X-rays in seconds,
              highlighting potential pneumonia indicators. This preliminary
              screening tool helps prioritize cases and accelerate referral
              decisions.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {stats.slice(2, 4).map((stat, idx) => (
                <div
                  key={idx}
                  className="text-center p-4 bg-green-50 rounded-lg"
                >
                  <div className="text-2xl font-bold text-green-600">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mission;
