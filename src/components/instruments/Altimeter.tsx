import React, { useEffect, useState } from 'react';

interface AltimeterProps {
  altitude: number; // in feet
  qnh: number; // in hPa
}

export const Altimeter: React.FC<AltimeterProps> = ({ altitude, qnh = 1013 }) => {
  const [displayAltitude, setDisplayAltitude] = useState(altitude);

  // Smooth transition
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayAltitude(prev => prev + (altitude - prev) * 0.15);
    }, 50);
    return () => clearInterval(interval);
  }, [altitude]);

  // Calculate needle positions
  const hundreds = (displayAltitude % 1000) / 1000 * 360;
  const thousands = (displayAltitude % 10000) / 10000 * 360;
  const tenThousands = (displayAltitude % 100000) / 100000 * 360;

  return (
    <div className="relative w-full aspect-square bg-black rounded-full border-4 border-gray-700 shadow-xl">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Outer ring markings */}
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = i * 36 - 90;
            const rad = (angle * Math.PI) / 180;
            const x1 = 100 + 85 * Math.cos(rad);
            const y1 = 100 + 85 * Math.sin(rad);
            const x2 = 100 + 75 * Math.cos(rad);
            const y2 = 100 + 75 * Math.sin(rad);
            const textX = 100 + 65 * Math.cos(rad);
            const textY = 100 + 65 * Math.sin(rad);
            
            return (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="2" />
                <text
                  x={textX}
                  y={textY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {i}
                </text>
              </g>
            );
          })}
          
          {/* Minor ticks */}
          {Array.from({ length: 50 }).map((_, i) => {
            const angle = i * 7.2 - 90;
            const rad = (angle * Math.PI) / 180;
            const x1 = 100 + 85 * Math.cos(rad);
            const y1 = 100 + 85 * Math.sin(rad);
            const x2 = 100 + 80 * Math.cos(rad);
            const y2 = 100 + 80 * Math.sin(rad);
            
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1"
              />
            );
          })}
          
          {/* 10,000 ft hand (triangle) */}
          <g transform={`rotate(${tenThousands} 100 100)`}>
            <polygon
              points="100,100 97,50 100,45 103,50"
              fill="white"
              stroke="black"
              strokeWidth="1"
            />
          </g>
          
          {/* 1,000 ft hand */}
          <g transform={`rotate(${thousands} 100 100)`}>
            <polygon
              points="100,100 97,35 100,25 103,35"
              fill="white"
              stroke="black"
              strokeWidth="1"
            />
          </g>
          
          {/* 100 ft hand (longest) */}
          <g transform={`rotate(${hundreds} 100 100)`}>
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="20"
              stroke="white"
              strokeWidth="3"
            />
            <polygon
              points="100,20 97,30 103,30"
              fill="white"
            />
          </g>
          
          {/* Center hub */}
          <circle cx="100" cy="100" r="6" fill="white" stroke="black" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Digital readout */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-8">
        <div className="bg-black border-2 border-white px-3 py-1 rounded">
          <span className="text-display-green text-sm font-mono font-bold">
            {Math.round(displayAltitude).toString().padStart(5, '0')}
          </span>
        </div>
      </div>
      
      {/* QNH setting */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="bg-black border border-white px-2 py-0.5 rounded text-xs">
          <span className="text-white font-mono">{qnh}</span>
        </div>
      </div>
      
      {/* Label */}
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <span className="text-white text-xs font-mono font-bold">ALT</span>
      </div>
    </div>
  );
};
