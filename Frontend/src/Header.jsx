import React from "react";

function Header() {
  return (
    <header className="bg-gray-900 text-gray-300  py-3 px-10 w-[85%]  fixed top-5 left-1/2 -translate-x-1/2 rounded-xl z-40 shadow-lg">
      <div className="flex justify-between items-center">
        <p className="text-4xl font-serif ">Ez-med</p>
        <ul className="flex gap-6 text-lg">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#mission">Our mission</a>
          </li>
          <li>
            <a href="#work">how it works</a>
          </li>
          <li>
            <a href="#tech">Technologies</a>
          </li>
          <li>
            <a href="#performance">Performance</a>
          </li>
        </ul>
        <div>
          <button className="group bg-white text-sky-900 px-8 py-2 rounded-full font-semibold hover:bg-sky-50 transition-all transform hover:scale-105 shadow-xl flex items-center">
            Try It Now
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
