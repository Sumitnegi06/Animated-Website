import { useState } from "react";

export default function SearchButton() {
  // 1. Keep track of hover state to animate the icon dynamically
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center hover:animate-pulse gap-4">
      {/* Our Interactive Button */}
      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95"
      >
        {/* 2. THE SVG ICON */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none" // Keeps the background of the icon hollow
          viewBox="0 0 24 24" // Sets our internal 24x24 drawing grid
          strokeWidth="2" // Sets line thickness to 2 units
          stroke="currentColor" // Tells the lines to match the Tailwind text color
          // 3. TAILWIND STYLING: Adjust size and animate based on React state
          className={`w-5 h-5 transition-transform duration-200 ${
            isHovered ? "scale-125 rotate-5 text-slate-800" : "text-white"
          }`}
        >
          {/* This path draws the magnifying glass shape on the 24x24 grid */}
          <path
            strokeLinecap="round" // Rounds the edges of the lines smoothly
            strokeLinejoin="round" // Rounds the corners where lines meet
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>

        <span>Search Components</span>
      </button>
    </div>
  );
}
