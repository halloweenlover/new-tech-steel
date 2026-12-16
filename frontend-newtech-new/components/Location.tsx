"use client";
import React from "react";
import { motion } from "framer-motion";

// REAL Coordinates: [Longitude, Latitude]
const INDIA_COORDS: [number, number] = [77.209, 28.613]; // New Delhi

// Equirectangular projection sized to the export regions shown in the map.
const project = ([longitude, latitude]: [number, number]): [number, number] => [
  ((longitude + 180) / 360) * 1000,
  ((90 - latitude) / 180) * 500,
];

const hub = project(INDIA_COORDS);

const destinations = [
  { id: "africa",     label: "Africa",     coords: [20.0, 0.0] as [number, number],     desc: "Industrial rollers for paper & textile mills" },
  { id: "bangladesh", label: "Bangladesh", coords: [90.412, 23.810] as [number, number], desc: "Garment & printing industry rollers" },
  { id: "middleeast", label: "Middle East", coords: [55.270, 25.204] as [number, number], desc: "PU & rubber rollers for processing" },
  { id: "sea",        label: "SE Asia",    coords: [103.819, 1.352] as [number, number], desc: "Precision engineering solutions" },
];

const LocationSection = () => {
  return (
    <section className="pt-24 pb-24 bg-[#0B2545] overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header - Consistent with your design */}
        <div className="flex flex-col lg:flex-row gap-12 items-start mb-16">
          <div className="lg:w-1/3">
            <p className="text-blue-500 font-bold text-xs tracking-[4px] uppercase mb-4">Our Reach</p>
            <h2 className="text-5xl md:text-6xl font-black uppercase leading-tight tracking-tighter text-white">
              Global <br /> <span className="text-blue-500">Exports</span>
            </h2>
          </div>
          <p className="lg:w-2/3 text-gray-500 font-medium text-sm leading-relaxed uppercase tracking-widest border-l-2 border-blue-500 pl-6 self-center">
            From Sahibabad, Delhi NCR — NewTech Steelss' ISO 9001:2008 certified products reach
            industrial clients across Africa, South Asia, and the Middle East.
          </p>
        </div>

        {/* MAP CONTAINER */}
        <div className="relative w-full aspect-[2/1] bg-[#0B2545] rounded-3xl border border-white/10 overflow-hidden">
          <svg viewBox="0 0 1000 500" className="h-full w-full" role="img" aria-label="Export destinations from India">
            <defs>
              <pattern id="map-grid" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#ffffff" strokeOpacity=".06" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="1000" height="500" fill="url(#map-grid)" />
            <path d="M65 145 115 105 190 95 230 120 275 115 305 145 290 180 255 195 238 230 200 235 175 270 138 260 120 225 88 215 68 180Z M285 245 315 225 345 240 350 275 330 305 302 295Z M430 120 470 105 515 120 530 155 508 180 470 175 445 155Z M500 190 555 165 615 175 650 205 635 245 600 260 575 300 535 285 520 250 490 235Z M670 160 720 140 785 155 815 185 800 220 755 225 730 205 695 210Z M780 285 830 270 870 290 858 320 815 325Z" fill="#173653" stroke="#31516d" strokeWidth="2" strokeLinejoin="round" />
            {destinations.map((dest) => {
              const point = project(dest.coords);
              return <line key={`line-${dest.id}`} x1={hub[0]} y1={hub[1]} x2={point[0]} y2={point[1]} stroke="#2563eb" strokeWidth="2" strokeDasharray="6 8" />;
            })}
            <circle cx={hub[0]} cy={hub[1]} r="16" fill="#2563eb" fillOpacity=".2">
              <animate attributeName="r" values="10;20;10" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx={hub[0]} cy={hub[1]} r="6" fill="#2563eb" />
            <text x={hub[0]} y={hub[1] - 20} textAnchor="middle" className="fill-white text-[13px] font-black uppercase">India (Hub)</text>
            {destinations.map((dest) => {
              const point = project(dest.coords);
              return <g key={dest.id}>
                <circle cx={point[0]} cy={point[1]} r="5" fill="#2563eb" />
                <text x={point[0]} y={point[1] + 20} textAnchor="middle" className="fill-blue-500 text-[12px] font-bold uppercase">{dest.label}</text>
              </g>;
            })}
          </svg>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 mt-8 border border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {destinations.map((dest) => (
            <div key={dest.id} className="p-8 hover:bg-blue-500/5 transition-colors group">
              <div className="w-8 h-[2px] bg-blue-500 mb-4 group-hover:w-12 transition-all" />
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-2">{dest.label}</h4>
              <p className="text-gray-500 text-[11px] leading-relaxed">{dest.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LocationSection;
