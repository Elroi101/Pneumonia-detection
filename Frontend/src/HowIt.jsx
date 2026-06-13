import React from "react";
import {
  FaUserCircle,
  FaUserClock,
  FaRocket,
  FaMicroscope,
} from "react-icons/fa";

function HowIt() {
  const steps = [
    {
      icon: <FaMicroscope className="text-4xl text-sky-600" />,
      title: "Upload X-Ray",
      description: "Submit a chest X-ray image in DICOM, JPEG, or PNG format",
    },
    {
      icon: <FaUserCircle className="text-4xl text-sky-600" />,
      title: "AI Analysis",
      description:
        "Our model analyzes the image in seconds using deep learning",
    },
    {
      icon: <FaUserClock className="text-4xl text-sky-600" />,
      title: "Review Results",
      description:
        "Get probability scores with highlighted regions of interest",
    },
    {
      icon: <FaRocket className="text-4xl text-sky-600" />,
      title: "Take Action",
      description: "Use results to prioritize cases and guide next steps",
    },
  ];

  return (
    <div id="work" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          How It Works
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="text-center group hover:transform hover:scale-105 transition-all"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-sky-100 rounded-full flex items-center justify-center group-hover:bg-gray-900 transition-colors">
                  <div className="group-hover:text-white transition-colors">
                    {step.icon}
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-sky-200">
                    <div className="absolute right-0 w-2 h-2 bg-sky-400 rounded-full -mt-1"></div>
                  </div>
                )}
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HowIt;
