import React, { useEffect, useState } from 'react';

interface AirspeedIndicatorProps {
  airspeed: number; // in knots
}

export const AirspeedIndicator: React.FC<AirspeedIndicatorProps> = ({ airspeed }) => {
  const [displaySpeed, setDisplaySpeed] = useState(airspeed);

  // Smooth transition
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplaySpeed(prev => {
        const diff = airspeed - prev;
        return prev + diff * 0.15;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [airspeed]);

  // Calculate needle rotation (-45° to 225° for 0-300 knots)
  const needleRotation = -45 + (displaySpeed / 300) * 270;

  // Color zones
  const getSpeedColor = (speed: number) => {
    if (speed < 60) return 'text-white'; // White arc (flaps)
    if (speed < 178) return 'text-display-green'; // Green arc (normal)
    if (speed < 250) return 'text-display-amber'; // Yellow arc (caution)
    return 'text-display-red'; // Red line (never exceed)
  };

  return (
    <div className="relative w-full aspect-square bg-black rounded-full border-4 border-gray-700 shadow-xl">
      {/* Background markings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Color arcs */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="12"
            strokeDasharray="50 283"
            strokeDashoffset="-35"
          />
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="rgba(34,197,94,0.5)"
            strokeWidth="12"
            strokeDasharray="118 283"
            strokeDashoffset="-85"
          />
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="rgba(255,179,0,0.5)"
            strokeWidth="12"
            strokeDasharray="72 283"
            strokeDashoffset="-203"
          />
          
          {/* Major tick marks and numbers */}
          {[0, 50, 100, 150, 200, 250, 300].map((speed, i) => {
            const angle = -135 + (i * 270) / 6;
            const rad = (angle * Math.PI) / 180;
            const x1 = 100 + 70 * Math.cos(rad);
            const y1 = 100 + 70 * Math.sin(rad);
            const x2 = 100 + 60 * Math.cos(rad);
            const y2 = 100 + 60 * Math.sin(rad);
            const textX = 100 + 50 * Math.cos(rad);
            const textY = 100 + 50 * Math.sin(rad);
            
            return (
              <g key={speed}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="white"
                  strokeWidth="2"
                />
                <text
                  x={textX}
                  y={textY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {speed === 0 ? '0' : speed / 10}
                </text>
              </g>
            );
          })}
          
          {/* Minor tick marks */}
          {Array.from({ length: 30 }).map((_, i) => {
            const angle = -135 + (i * 270) / 30;
            const rad = (angle * Math.PI) / 180;
            const x1 = 100 + 70 * Math.cos(rad);
            const y1 = 100 + 70 * Math.sin(rad);
            const x2 = 100 + 65 * Math.cos(rad);
            const y2 = 100 + 65 * Math.sin(rad);
            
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
          
          {/* Needle */}
          <g transform={`rotate(${needleRotation} 100 100)`}>
            <polygon
              points="100,100 98,30 100,20 102,30"
              fill="white"
              stroke="black"
              strokeWidth="1"
            />
            <circle cx="100" cy="100" r="5" fill="white" stroke="black" strokeWidth="2" />
          </g>
        </svg>
      </div>
      
      {/* Label */}
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <span className="text-white text-xs font-mono font-bold">AIRSPEED</span>
        <div className={`text-lg font-bold font-mono ${getSpeedColor(displaySpeed)}`}>
          {Math.round(displaySpeed)}
        </div>
      </div>
    </div>
  );
};
