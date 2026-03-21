import React from "react";
import { cn } from "@/lib/utils";
import { useFMSStore } from "@/state/store";
import { FlightDirectorBars } from "./pfd/FlightDirectorBars";
import { FlightModeAnnunciator } from "./pfd/FlightModeAnnunciator";
import { VSpeedBugs } from "./pfd/VSpeedBugs";
import { SpeedTrendVector } from "./pfd/SpeedTrendVector";
import { AltitudeTrendTape } from "./pfd/AltitudeTrendTape";
import { AdditionalIndicators } from "./pfd/AdditionalIndicators";

interface PFDProps {
  className?: string;
}

const PFD: React.FC<PFDProps> = ({ className }) => {
  const { flightData, flightPhase, controlsState, efisSettings } = useFMSStore();

  const {
    pitch = 2.5,
    roll = 0,
    heading = 284,
    ias = 270,
    altitude = 32000,
    vsi = 0,
    mach = 0.78,
    groundSpeed = 450,
    fdActive = false,
    ap1Active = false,
    ap2Active = false,
    athrActive = false,
    speedMode = "MANAGED",
    headingMode = "MANAGED",
    altitudeMode = "MANAGED",
    selectedAltitude = 35000,
    selectedSpeed = 280,
  } = controlsState;

  const isAutopilotEngaged = ap1Active || ap2Active;
  const pitchToPixels = (degrees: number) => degrees * 4;

  // A320 V-speeds
  const v1 = 145;
  const vr = 150;
  const v2 = 155;
  const greenDot = 210;

  const renderPitchLadder = () => {
    const lines = [];
    for (let i = -20; i <= 20; i += 10) {
      if (i === 0) continue;
      const y = pitchToPixels(i - pitch);
      const lineWidth = 70;

      lines.push(
        <g key={i}>
          <line
            x1={-lineWidth / 2}
            y1={-y}
            x2={lineWidth / 2}
            y2={-y}
            stroke="#22c55e"
            strokeWidth="2.5"
          />
          <text x={-lineWidth / 2 - 20} y={-y + 5} fill="var(--display-green)" fontSize="16" fontFamily="ECAMFontRegular" fontWeight="normal">
            {Math.abs(i)}
          </text>
          <text x={lineWidth / 2 + 8} y={-y + 5} fill="var(--display-green)" fontSize="16" fontFamily="ECAMFontRegular" fontWeight="normal">
            {Math.abs(i)}
          </text>
        </g>
      );
    }
    return lines;
  };

  const renderBankScale = () => {
    const marks = [
      { angle: -60, size: 12 },
      { angle: -45, size: 15 },
      { angle: -30, size: 12 },
      { angle: -20, size: 8 },
      { angle: -10, size: 8 },
      { angle: 0, size: 0 },
      { angle: 10, size: 8 },
      { angle: 20, size: 8 },
      { angle: 30, size: 12 },
      { angle: 45, size: 15 },
      { angle: 60, size: 12 }
    ];

    return marks.map(({ angle, size }) => {
      if (angle === 0) return null;
      const rad = (angle * Math.PI) / 180;
      const r = 155;
      const x = Math.sin(rad) * r;
      const y = -Math.cos(rad) * r;

      return (
        <line
          key={angle}
          x1={x}
          y1={y}
          x2={x * (r - size) / r}
          y2={y * (r - size) / r}
          stroke="#22c55e"
          strokeWidth="2.5"
        />
      );
    });
  };

  const renderSpeedTape = () => {
    const speeds = [];
    const displaySpeed = Math.round(ias);
    const baseSpeed = Math.floor(displaySpeed / 20) * 20;

    for (let i = baseSpeed - 60; i <= baseSpeed + 80; i += 20) {
      const offset = (displaySpeed - i) * 5.5;
      if (i >= 100 && i <= 400) {
        speeds.push(
          <g key={i} transform={`translate(0, ${offset})`}>
            <text x="55" y="5" fill="white" fontSize="22" fontFamily="ECAMFontRegular" fontWeight="normal" textAnchor="end">
              {i}
            </text>
            <line x1="60" y1="0" x2="75" y2="0" stroke="#22c55e" strokeWidth="2" />
          </g>
        );
      }
    }

    for (let i = baseSpeed - 60; i <= baseSpeed + 80; i += 10) {
      if (i % 20 !== 0 && i >= 100 && i <= 400) {
        const offset = (displaySpeed - i) * 5.5;
        speeds.push(
          <line key={`tick-${i}`} x1="65" y1={offset} x2="75" y2={offset} stroke="#22c55e" strokeWidth="1.5" />
        );
      }
    }

    return speeds;
  };

  const renderAltitudeTape = () => {
    const altitudes = [];
    const displayAlt = Math.round(altitude);
    const baseAlt = Math.floor(displayAlt / 100) * 100;

    for (let i = baseAlt - 300; i <= baseAlt + 400; i += 100) {
      const offset = (displayAlt - i) * 0.55;
      altitudes.push(
        <g key={i} transform={`translate(0, ${offset})`}>
          <line x1="0" y1="0" x2="15" y2="0" stroke="#22c55e" strokeWidth="2" />
          <text x="22" y="6" fill="white" fontSize="22" fontFamily="ECAMFontRegular" fontWeight="normal">
            {Math.abs(i / 100)}
          </text>
        </g>
      );
    }

    return altitudes;
  };

  const renderVerticalSpeed = () => {
    const marks = [];
    const scale = [6, 2, 1, 0, 1, 2, 6];
    const positions = [-120, -80, -40, 0, 40, 80, 120];

    scale.forEach((value, idx) => {
      const y = positions[idx];
      if (value > 0) {
        marks.push(
          <g key={`vs-${idx}`}>
            <line x1="8" y1={y} x2="18" y2={y} stroke="#22c55e" strokeWidth="1.5" />
            <text x="22" y={y + 4} fill="var(--display-green)" fontSize="14" fontFamily="ECAMFontRegular">
              {value}
            </text>
          </g>
        );
      }
    });

    return marks;
  };

  return (
    <div
      className={cn("relative w-full h-full bg-[#0a0e1a] overflow-hidden", className)}
      style={{ margin: 0, padding: 0 }}
    >
      {/* Flight Mode Annunciator */}
      <FlightModeAnnunciator />

      {/* Main PFD Display */}
      <div className="absolute inset-0 top-10">
        <svg
          viewBox="0 0 900 700"
          preserveAspectRatio="xMidYMid meet"
          style={{ width: '100%', height: '100%', display: 'block' }}
        >
          <defs>
            <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#1e40af', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="groundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#78350f', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#92400e', stopOpacity: 1 }} />
            </linearGradient>
          </defs>

          {/* Speed Tape - Left Side */}
          <g transform="translate(80, 350)">
            <rect x="0" y="-250" width="75" height="500" fill="#0f1419" opacity="0.95" />
            <rect x="0" y="-250" width="75" height="500" fill="none" stroke="#1a3a1a" strokeWidth="2" />

            <clipPath id="speedClip">
              <rect x="0" y="-250" width="75" height="500" />
            </clipPath>

            <g clipPath="url(#speedClip)">
              {renderSpeedTape()}
            </g>

            {/* Current speed box */}
            <rect x="-5" y="-28" width="85" height="56" fill="#0a0e1a" stroke="#22c55e" strokeWidth="3" />
            <text x="40" y="8" fill="white" fontSize="32" fontFamily="ECAMFontRegular" fontWeight="normal" textAnchor="middle">
              {Math.round(ias)}
            </text>

            {/* V-Speed Bugs */}
            <VSpeedBugs
              speedTapeX={0}
              speedTapeY={-250}
              speedTapeHeight={500}
              minSpeed={Math.max(100, ias - 50)}
              maxSpeed={Math.min(400, ias + 50)}
              currentSpeed={ias}
            />

            {/* Speed Trend Vector */}
            <SpeedTrendVector
              currentSpeed={ias}
              speedTapeX={0}
              speedTapeY={-250}
              speedTapeHeight={500}
              minSpeed={Math.max(100, ias - 50)}
              maxSpeed={Math.min(400, ias + 50)}
            />
          </g>

          {/* Altitude Tape - Right Side */}
          <g transform="translate(740, 350)">
            <rect x="0" y="-250" width="90" height="500" fill="#0f1419" opacity="0.95" />
            <rect x="0" y="-250" width="90" height="500" fill="none" stroke="#1a3a1a" strokeWidth="2" />

            <clipPath id="altClip">
              <rect x="0" y="-250" width="90" height="500" />
            </clipPath>

            <g clipPath="url(#altClip)">
              {renderAltitudeTape()}
            </g>

            {/* Current altitude box */}
            <rect x="-5" y="-28" width="100" height="56" fill="#0a0e1a" stroke="#22c55e" strokeWidth="3" />
            <text x="47" y="8" fill="white" fontSize="32" fontFamily="ECAMFontRegular" fontWeight="normal" textAnchor="middle">
              {Math.round(altitude)}
            </text>

            {/* Altitude Trend Tape */}
            <AltitudeTrendTape
              currentAltitude={altitude}
              altitudeTapeX={0}
              altitudeTapeY={-250}
              altitudeTapeHeight={500}
              minAltitude={Math.max(0, altitude - 1000)}
              maxAltitude={altitude + 1000}
            />
          </g>

          {/* Vertical Speed Indicator */}
          <g transform="translate(840, 350)">
            <rect x="0" y="-140" width="35" height="280" fill="#0f1419" opacity="0.95" stroke="#1a3a1a" strokeWidth="2" />
            {renderVerticalSpeed()}

            {/* VS pointer */}
            <polygon
              points={`0,${Math.max(-120, Math.min(120, vsi / 50))} 8,${Math.max(-120, Math.min(120, vsi / 50)) - 6} 8,${Math.max(-120, Math.min(120, vsi / 50)) + 6}`}
              fill="#22c55e"
            />
          </g>

          {/* Attitude Indicator - Center */}
          <g transform="translate(450, 350)">
            <defs>
              <clipPath id="attitudeClip">
                <circle cx="0" cy="0" r="165" />
              </clipPath>
            </defs>

            <g clipPath="url(#attitudeClip)">
              <g transform={`rotate(${roll})`}>
                {/* Sky */}
                <rect x="-300" y={-500 + pitchToPixels(pitch)} width="600" height="500" fill="url(#skyGradient)" />
                {/* Ground */}
                <rect x="-300" y={pitchToPixels(pitch)} width="600" height="500" fill="url(#groundGradient)" />
                {/* Horizon line */}
                <line
                  x1="-300"
                  y1={pitchToPixels(pitch)}
                  x2="300"
                  y2={pitchToPixels(pitch)}
                  stroke="#22c55e"
                  strokeWidth="3.5"
                />

                {/* Pitch ladder */}
                {renderPitchLadder()}
              </g>
            </g>

            {/* Attitude circle border */}
            <circle cx="0" cy="0" r="165" fill="none" stroke="#22c55e" strokeWidth="3" />

            {/* Bank scale at top */}
            <g>
              {renderBankScale()}
            </g>

            {/* Bank pointer - yellow triangle at top */}
            <g transform={`rotate(${roll})`}>
              <path d="M 0,-165 L -10,-180 L 10,-180 Z" fill="#facc15" stroke="#0a0e1a" strokeWidth="1.5" />
            </g>

            {/* Fixed bank reference at top */}
            <path d="M 0,-158 L -10,-175 L 10,-175 Z" fill="#facc15" stroke="#0a0e1a" strokeWidth="1.5" />

            {/* Flight Director bars - green */}
            {fdActive && (
              <>
                <line x1="-140" y1="0" x2="-35" y2="0" stroke="#22c55e" strokeWidth="5" />
                <line x1="35" y1="0" x2="140" y2="0" stroke="#22c55e" strokeWidth="5" />
                <line x1="0" y1="-120" x2="0" y2="-35" stroke="#22c55e" strokeWidth="5" />
                <rect x="-10" y="-10" width="20" height="20" fill="#22c55e" />
              </>
            )}

            {/* Aircraft reference symbol - yellow wings */}
            <g>
              <rect x="-75" y="-3" width="60" height="6" fill="#facc15" stroke="#0a0e1a" strokeWidth="1.5" />
              <rect x="15" y="-3" width="60" height="6" fill="#facc15" stroke="#0a0e1a" strokeWidth="1.5" />
              <rect x="-18" y="-3" width="8" height="20" fill="#facc15" stroke="#0a0e1a" strokeWidth="1.5" />
              <rect x="10" y="-3" width="8" height="20" fill="#facc15" stroke="#0a0e1a" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="5" fill="#facc15" stroke="#0a0e1a" strokeWidth="1.5" />
            </g>
          </g>

          {/* Bottom slip indicator */}
          <g transform="translate(450, 580)">
            <circle cx="-30" cy="0" r="4" fill="#9ca3af" />
            <circle cx="-20" cy="0" r="4" fill="#9ca3af" />
            <circle cx="-10" cy="0" r="4" fill="#9ca3af" />
            <circle cx="0" cy="0" r="4" fill="#9ca3af" />
            <circle cx="10" cy="0" r="4" fill="#9ca3af" />
            <circle cx="20" cy="0" r="4" fill="#9ca3af" />
            <circle cx="30" cy="0" r="4" fill="#9ca3af" />

            <rect x="-4" y="-15" width="8" height="30" fill="#facc15" stroke="#0a0e1a" strokeWidth="1.5" />
          </g>

          {/* Flight Director Bars */}
          <FlightDirectorBars
            width={900}
            height={700}
            centerX={450}
            centerY={350}
          />

          {/* Additional Indicators */}
          <AdditionalIndicators />
        </svg>

        {/* Bottom Status Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-black/90 border-t-2 border-gray-800 z-10 flex items-center justify-around px-4">
          <span className="text-white text-xs font-pfd">QNH: {efisSettings?.qnh || 1013}</span>
          <span className="text-white text-xs font-pfd">TAT: {Math.round(15 - altitude / 500)}°C</span>
          <span className="text-white text-xs font-pfd">GS: {Math.round(groundSpeed)} KT</span>
          {altitude < 2500 && (
            <span className="text-yellow-400 text-xs font-pfd font-bold">RA: {Math.round(altitude)} FT</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PFD;
