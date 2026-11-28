'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { MONITORED_CITIES } from '@/services/providers/air-quality-service';
import {
  Droplets,
  Eye,
  Thermometer,
  Waves,
  MapPin,
  Maximize2,
  Minimize2,
  Layers,
  Compass,
  Plus,
  Minus,
  Navigation,
  Wind,
} from 'lucide-react';

export function SpatialUrbanCorridor() {
  const { reading, activeCity, setActiveCity } = useApp();
  const [is3DMode, setIs3DMode] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activeOrb, setActiveOrb] = useState<string | null>(null);

  // Compute metrics based on active reading
  const humidity = reading.hourlyForecast[0]?.humidity ?? 76;
  const temp = reading.hourlyForecast[0]?.temperatureC ?? 19;
  const visibilityKm = reading.aqi > 300 ? 1.5 : reading.aqi > 200 ? 3.2 : reading.aqi > 100 ? 6.0 : 10.0;
  const rainfallMm = 0;

  // Plume color scheme based on CPCB AQI
  const plumeGradient =
    reading.aqi > 300
      ? 'from-rose-600/80 via-red-500/70 to-amber-500/60'
      : reading.aqi > 200
      ? 'from-orange-500/80 via-amber-500/70 to-yellow-400/60'
      : reading.aqi > 100
      ? 'from-amber-400/80 via-yellow-300/70 to-lime-400/60'
      : 'from-emerald-500/80 via-teal-400/70 to-cyan-400/60';

  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-b from-slate-100 via-slate-50 to-slate-200 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 border border-slate-200 dark:border-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.06)] min-h-[380px] sm:min-h-[460px] flex flex-col justify-between p-4 sm:p-6 transition-all">
      {/* Top Floating Island Header */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
        {/* Left Pill: Location Selector */}
        <div className="flex items-center gap-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-700/80 text-xs font-semibold">
          <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <select
            value={activeCity}
            onChange={(e) => setActiveCity(e.target.value)}
            className="bg-transparent border-none text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer pr-1 font-bold text-xs"
          >
            {Object.entries(MONITORED_CITIES).map(([key, loc]) => (
              <option key={key} value={key} className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                {loc.neighbourhood ? `${loc.neighbourhood}, ` : ''}{loc.city}, {loc.country}
              </option>
            ))}
          </select>
        </div>

        {/* Right Pill: Weather & Time Pill */}
        <div className="flex items-center gap-2.5 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-700/80 text-xs font-medium text-slate-700 dark:text-slate-200">
          <span className="flex items-center gap-1.5 font-bold">
            <Thermometer className="h-3.5 w-3.5 text-amber-500" /> {temp}°C
          </span>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
            {reading.observationTime}
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase text-white shadow-sm" style={{ backgroundColor: reading.band.color }}>
            {reading.band.label}
          </span>
        </div>
      </div>

      {/* 3D Spatial Urban Canvas */}
      <div
        className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none transition-transform duration-500"
        style={{
          transform: `scale(${zoomLevel}) ${is3DMode ? 'rotateX(58deg) rotateZ(-36deg)' : 'rotateX(0deg) rotateZ(0deg)'}`,
          transformStyle: 'preserve-3d',
        }}
      >
        <svg
          viewBox="0 0 1000 600"
          className="w-[140%] h-[140%] max-w-none opacity-90 transition-all duration-700"
        >
          <defs>
            <linearGradient id="plumeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.85" />
              <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#ef4444" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#991b1b" stopOpacity="0.85" />
            </linearGradient>

            <filter id="corridorGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="16" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Grid Lines */}
          <g stroke="currentColor" strokeWidth="0.5" className="text-slate-300/40 dark:text-slate-700/30">
            {Array.from({ length: 24 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 28} x2="1000" y2={i * 28} />
            ))}
            {Array.from({ length: 36 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 30} y1="0" x2={i * 30} y2="600" />
            ))}
          </g>

          {/* Surrounding City Buildings (Monochrome low poly) */}
          <g className="fill-slate-200 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700/80" strokeWidth="1">
            <polygon points="120,240 180,210 220,230 160,260" />
            <polygon points="120,240 160,260 160,320 120,300" className="fill-slate-300/80 dark:fill-slate-800/80" />
            <polygon points="160,260 220,230 220,290 160,320" className="fill-slate-200/90 dark:fill-slate-700/80" />

            <polygon points="200,160 270,120 310,140 240,180" />
            <polygon points="200,160 240,180 240,240 200,220" className="fill-slate-300/80 dark:fill-slate-800/80" />
            <polygon points="240,180 310,140 310,200 240,240" className="fill-slate-200/90 dark:fill-slate-700/80" />

            <polygon points="680,360 760,320 810,345 730,385" />
            <polygon points="680,360 730,385 730,460 680,435" className="fill-slate-300/80 dark:fill-slate-800/80" />
            <polygon points="730,385 810,345 810,420 730,460" className="fill-slate-200/90 dark:fill-slate-700/80" />

            <polygon points="760,240 830,200 870,220 800,260" />
            <polygon points="760,240 800,260 800,320 760,300" className="fill-slate-300/80 dark:fill-slate-800/80" />
            <polygon points="800,260 870,220 870,280 800,320" className="fill-slate-200/90 dark:fill-slate-700/80" />
          </g>

          {/* Central Atmospheric Smog Plume Corridor (Glowing 3D Street Canyon) */}
          <g filter="url(#corridorGlow)">
            {/* Base Corridor Ground Heatmap */}
            <polygon
              points="260,320 620,140 760,210 400,390"
              fill="url(#plumeGrad)"
              opacity="0.65"
            />

            {/* Elevated 3D Building Blocks along the corridor */}
            {/* Block 1: Green/Satisfactory entry zone */}
            <polygon points="280,330 330,305 360,320 310,345" fill="#10b981" opacity="0.9" />
            <polygon points="280,330 310,345 310,410 280,395" fill="#059669" />
            <polygon points="310,345 360,320 360,385 310,410" fill="#047857" />

            {/* Block 2: Moderate/Yellow zone */}
            <polygon points="370,285 430,255 470,275 410,305" fill="#eab308" opacity="0.9" />
            <polygon points="370,285 410,305 410,385 370,365" fill="#ca8a04" />
            <polygon points="410,305 470,275 470,355 410,385" fill="#a16207" />

            {/* Block 3: Poor/Orange zone */}
            <polygon points="480,230 550,195 590,215 520,250" fill="#f97316" opacity="0.9" />
            <polygon points="480,230 520,250 520,345 480,325" fill="#ea580c" />
            <polygon points="520,250 590,215 590,310 520,345" fill="#c2410c" />

            {/* Block 4: Very Poor/Severe High-Rise Canyon */}
            <polygon points="570,180 650,140 700,165 620,205" fill="#dc2626" opacity="0.9" />
            <polygon points="570,180 620,205 620,315 570,290" fill="#b91c1c" />
            <polygon points="620,205 700,165 700,275 620,315" fill="#991b1b" />
          </g>

          {/* Inversion Plume Mist Flow */}
          <ellipse cx="500" cy="270" rx="260" ry="85" fill="url(#plumeGrad)" opacity="0.3" filter="url(#corridorGlow)" />
        </svg>
      </div>

      {/* Floating Spatial Data Orbs (Accurate overlay matching reference design) */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto max-w-4xl mx-auto w-full px-2">
        {/* Orb 1: Rainfall */}
        <div
          onMouseEnter={() => setActiveOrb('rain')}
          onMouseLeave={() => setActiveOrb(null)}
          className="group cursor-pointer bg-white/95 dark:bg-slate-800/95 backdrop-blur-md p-4 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-white dark:border-slate-700/80 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="h-9 w-9 rounded-full bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-1.5 transition-transform group-hover:scale-110">
            <Droplets className="h-4 w-4" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
            {rainfallMm} <span className="text-xs font-semibold text-slate-400">mm</span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            Rainfall
          </span>
        </div>

        {/* Orb 2: Humidity */}
        <div
          onMouseEnter={() => setActiveOrb('humidity')}
          onMouseLeave={() => setActiveOrb(null)}
          className="group cursor-pointer bg-white/95 dark:bg-slate-800/95 backdrop-blur-md p-4 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-white dark:border-slate-700/80 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="h-9 w-9 rounded-full bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-600 dark:text-teal-400 mb-1.5 transition-transform group-hover:scale-110">
            <Waves className="h-4 w-4" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
            {humidity} <span className="text-xs font-semibold text-slate-400">%</span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            Humidity
          </span>
        </div>

        {/* Orb 3: Temperature */}
        <div
          onMouseEnter={() => setActiveOrb('temp')}
          onMouseLeave={() => setActiveOrb(null)}
          className="group cursor-pointer bg-white/95 dark:bg-slate-800/95 backdrop-blur-md p-4 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-white dark:border-slate-700/80 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="h-9 w-9 rounded-full bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-1.5 transition-transform group-hover:scale-110">
            <Thermometer className="h-4 w-4" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
            {temp} <span className="text-xs font-semibold text-slate-400">°C</span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            Temperature
          </span>
        </div>

        {/* Orb 4: Visibility */}
        <div
          onMouseEnter={() => setActiveOrb('visibility')}
          onMouseLeave={() => setActiveOrb(null)}
          className="group cursor-pointer bg-white/95 dark:bg-slate-800/95 backdrop-blur-md p-4 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-white dark:border-slate-700/80 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="h-9 w-9 rounded-full bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-1.5 transition-transform group-hover:scale-110">
            <Eye className="h-4 w-4" />
          </div>
          <div className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
            {visibilityKm} <span className="text-xs font-semibold text-slate-400">km</span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            Visibility
          </span>
        </div>
      </div>

      {/* Bottom Floating Map Controls (Right-aligned widget stack) */}
      <div className="relative z-20 flex items-center justify-between w-full pt-2">
        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-3.5 py-1.5 rounded-2xl text-[11px] font-semibold text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex items-center gap-2">
          <span className="h-2 w-2 rounded-full animate-ping" style={{ backgroundColor: reading.band.color }} />
          <span>CPCB Urban Dispersion Corridor</span>
          <span className="text-slate-400">|</span>
          <span className="font-bold uppercase" style={{ color: reading.band.color }}>
            AQI {reading.aqi} • {reading.band.label}
          </span>
        </div>

        {/* Map Control Buttons */}
        <div className="flex items-center gap-1.5 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-1.5 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-700/80">
          <button
            onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
            title="Zoom In"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.1))}
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
            title="Zoom Out"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 my-auto" />
          <button
            onClick={() => setIs3DMode(!is3DMode)}
            className={`px-2 py-1 rounded-xl text-[11px] font-bold transition ${
              is3DMode ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 dark:text-slate-300'
            }`}
            title="Toggle 2D / 3D Isometric View"
          >
            {is3DMode ? '3D' : '2D'}
          </button>
          <button
            onClick={() => {
              setZoomLevel(1);
              setIs3DMode(true);
            }}
            className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
            title="Recenter Map"
          >
            <Navigation className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
