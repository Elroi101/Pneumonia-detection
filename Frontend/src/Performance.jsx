import React from "react";

function Performance() {
  const metrics = [
    {
      value: "94%",
      label: "Sensitivity",
      description: "Correctly identifies pneumonia cases",
    },
    {
      value: "91%",
      label: "Specificity",
      description: "Correctly rules out non-pneumonia",
    },
    {
      value: "0.97",
      label: "AUC-ROC",
      description: "Overall model discrimination",
    },
    {
      value: "2.5s",
      label: "Inference Time",
      description: "Average analysis per image",
    },
  ];

  return (
    <div>
      <div id="performance" className="py-16 bg-sky-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Performance Metrics
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {metrics.map((metric, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold mb-2">{metric.value}</div>
                <div className="text-xl font-semibold mb-2 opacity-90">
                  {metric.label}
                </div>
                <p className="text-sm opacity-75">{metric.description}</p>
              </div>
            ))}
          </div>
          <p className="text-center mt-8 text-sm opacity-80">
            Validated on independent test set of 1,000 chest X-rays
          </p>
        </div>
      </div>
      <div className="py-20 bg-gradient-to-r from-sky-500 to-sky-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Faster Screening?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of healthcare providers already using our tool
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="bg-white text-sky-600 px-8 py-3 rounded-full font-semibold hover:bg-sky-50 transition-all transform hover:scale-105 shadow-lg">
              Try It Free
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-sky-600 transition-all">
              Contact Us
            </button>
          </div>
          <p className="mt-6 text-sm opacity-75">
            No credit card required • Free for healthcare providers
          </p>
        </div>
      </div>
    </div>
  );
}

export default Performance;
