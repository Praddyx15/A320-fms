import React, { useEffect, useState } from 'react';

interface VerticalSpeedIndicatorProps {
  vsi: number; // feet per minute
}

export const VerticalSpeedIndicator: React.FC<VerticalSpeedIndicatorProps> = ({ vsi }) => {
  const [displayVSI, setDisplayVSI] = useState(vsi);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayVSI(prev => prev + (vsi - prev) * 0.2);
    }, 50);
    return () => clearInterval(interval);
  }, [vsi]);

  // Clamp to instrument range (-4000 to +4000 fpm)
  const clampedVSI = Math.max(-4000, Math.min(4000, displayVSI));
  
  // Calculate needle angle (-90° to +90°)
  // 0 fpm = 0°, ±2000 fpm = ±90°, scale non-linearly for realism
  const needleAngle = (clampedVSI / 2000) * 90;

  const getVSIColor = (rate: number) => {
    if (Math.abs(rate) < 500) return 'text-display-green';
    if (Math.abs(rate) < 2000) return 'text-display-amber';
    return 'text-display-red';
  };

  return (
    <div className="relative w-full aspect-square bg-black rounded-full border-4 border-gray-700 shadow-xl">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Scale markings - logarithmic spacing */}
          {[
            { value: -2, angle: -90 },
            { value: -1, angle: -60 },
            { value: -0.5, angle: -30 },
            { value: 0, angle: 0 },
            { value: 0.5, angle: 30 },
            { value: 1, angle: 60 },
            { value: 2, angle: 90 },
          ].map(({ value, angle }) => {
            const rad = ((angle - 90) * Math.PI) / 180;
            const x1 = 100 + 75 * Math.cos(rad);
            const y1 = 100 + 75 * Math.sin(rad);
            const x2 = 100 + 65 * Math.cos(rad);
            const y2 = 100 + 65 * Math.sin(rad);
            const textX = 100 + 55 * Math.cos(rad);
            const textY = 100 + 55 * Math.sin(rad);
            
            return (
              <g key={value}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="white"
                  strokeWidth="2"
                />
                {value !== 0 && (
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
                    {Math.abs(value)}
                  </text>
                )}
              </g>
            );
          })}
          
          {/* UP label */}
          <text
            x="100"
            y="25"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            UP
          </text>
          
          {/* DOWN label */}
          <text
            x="100"
            y="185"
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold"
            fontFamily="monospace"
          >
            DN
          </text>
          
          {/* Minor tick marks */}
          {Array.from({ length: 20 }).map((_, i) => {
            const angle = -90 + (i * 180) / 19 - 90;
            const rad = (angle * Math.PI) / 180;
            const x1 = 100 + 75 * Math.cos(rad);
            const y1 = 100 + 75 * Math.sin(rad);
            const x2 = 100 + 70 * Math.cos(rad);
            const y2 = 100 + 70 * Math.sin(rad);
            
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1"
              />
            );
          })}
          
          {/* Needle */}
          <g transform={`rotate(${needleAngle} 100 100)`}>
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="30"
              stroke="white"
              strokeWidth="3"
            />
            <polygon
              points="100,30 97,40 103,40"
              fill="white"
            />
          </g>
          
          {/* Center hub */}
          <circle cx="100" cy="100" r="5" fill="white" stroke="black" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Digital readout */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-10">
        <div className="bg-black border-2 border-white px-2 py-0.5 rounded">
          <span className={`text-xs font-mono font-bold ${getVSIColor(displayVSI)}`}>
            {displayVSI > 0 ? '+' : ''}{Math.round(displayVSI)}
          </span>
        </div>
      </div>
      
      {/* Label */}
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <span className="text-white text-xs font-mono font-bold">VSI</span>
      </div>
    </div>
  );
};
