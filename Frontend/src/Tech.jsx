import React from "react";

function Tech() {
  const technologies = [
    { name: "TensorFlow", category: "Deep Learning", icon: "🧠" },
    { name: "PyTorch", category: "Model Training", icon: "🔥" },
    { name: "CNN Architecture", category: "Custom Model", icon: "🔬" },
    { name: "DICOM Processing", category: "Medical Imaging", icon: "📊" },
    { name: "React + Tailwind", category: "Frontend", icon: "⚛️" },
    { name: "FastAPI", category: "Backend API", icon: "⚡" },
  ];
  return (
    <div>
      <div id="tech" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Built With Modern Technology
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {technologies.map((tech, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <div className="text-4xl mb-3">{tech.icon}</div>
                <h3 className="text-xl font-semibold">{tech.name}</h3>
                <p className="text-gray-500 text-sm">{tech.category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tech;
