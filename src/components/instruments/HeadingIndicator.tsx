import React, { useEffect, useState } from 'react';

interface HeadingIndicatorProps {
  heading: number; // 0-360 degrees
}

export const HeadingIndicator: React.FC<HeadingIndicatorProps> = ({ heading }) => {
  const [displayHeading, setDisplayHeading] = useState(heading);

  useEffect(() => {
    const interval = setInterval(() => {
      // Handle 360/0 wrap-around
      let targetHeading = heading;
      const diff = targetHeading - displayHeading;
      
      if (diff > 180) targetHeading -= 360;
      if (diff < -180) targetHeading += 360;
      
      setDisplayHeading(prev => {
        const newHeading = prev + (targetHeading - prev) * 0.15;
        return ((newHeading % 360) + 360) % 360;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [heading]);

  const rotation = -displayHeading;

  return (
    <div className="relative w-full aspect-square bg-black rounded-full border-4 border-gray-700 shadow-xl overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="relative w-full h-full"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 0.1s linear',
          }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {/* Cardinal directions and degree markings */}
            {[
              { dir: 'N', deg: 0, color: 'red' },
              { dir: '3', deg: 30 },
              { dir: '6', deg: 60 },
              { dir: 'E', deg: 90 },
              { dir: '12', deg: 120 },
              { dir: '15', deg: 150 },
              { dir: 'S', deg: 180 },
              { dir: '21', deg: 210 },
              { dir: '24', deg: 240 },
              { dir: 'W', deg: 270 },
              { dir: '30', deg: 300 },
              { dir: '33', deg: 330 },
            ].map(({ dir, deg, color }) => {
              const angle = deg - 90;
              const rad = (angle * Math.PI) / 180;
              const textX = 100 + 60 * Math.cos(rad);
              const textY = 100 + 60 * Math.sin(rad);
              const tickX1 = 100 + 75 * Math.cos(rad);
              const tickY1 = 100 + 75 * Math.sin(rad);
              const tickX2 = 100 + 85 * Math.cos(rad);
              const tickY2 = 100 + 85 * Math.sin(rad);
              
              return (
                <g key={deg}>
                  <line
                    x1={tickX1}
                    y1={tickY1}
                    x2={tickX2}
                    y2={tickY2}
                    stroke="white"
                    strokeWidth="3"
                  />
                  <text
                    x={textX}
                    y={textY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={color || 'white'}
                    fontSize={['N', 'E', 'S', 'W'].includes(dir) ? '18' : '14'}
                    fontWeight="bold"
                    fontFamily="monospace"
                    transform={`rotate(${-rotation} ${textX} ${textY})`}
                  >
                    {dir}
                  </text>
                </g>
              );
            })}
            
            {/* Minor tick marks */}
            {Array.from({ length: 36 }).map((_, i) => {
              const deg = i * 10;
              if (deg % 30 === 0) return null; // Skip major marks
              
              const angle = deg - 90;
              const rad = (angle * Math.PI) / 180;
              const tickX1 = 100 + 80 * Math.cos(rad);
              const tickY1 = 100 + 80 * Math.sin(rad);
              const tickX2 = 100 + 85 * Math.cos(rad);
              const tickY2 = 100 + 85 * Math.sin(rad);
              
              return (
                <line
                  key={i}
                  x1={tickX1}
                  y1={tickY1}
                  x2={tickX2}
                  y2={tickY2}
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="1"
                />
              );
            })}
          </svg>
        </div>
      </div>
      
      {/* Fixed aircraft symbol */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-1/3 h-1/3">
          <polygon
            points="50,30 45,50 55,50"
            fill="yellow"
            stroke="black"
            strokeWidth="1"
          />
        </svg>
      </div>
      
      {/* Digital heading readout */}
      <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
        <div className="bg-black border-2 border-white px-3 py-1 rounded">
          <span className="text-display-green text-base font-mono font-bold">
            {Math.round(displayHeading).toString().padStart(3, '0')}°
          </span>
        </div>
      </div>
      
      {/* Label */}
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <span className="text-white text-xs font-mono font-bold">HEADING</span>
      </div>
    </div>
  );
};
