import React, { useEffect, useState } from 'react';

interface TurnCoordinatorProps {
  roll: number; // degrees
  yaw: number; // degrees per second
}

export const TurnCoordinator: React.FC<TurnCoordinatorProps> = ({ roll, yaw }) => {
  const [displayRoll, setDisplayRoll] = useState(roll);
  const [displayYaw, setDisplayYaw] = useState(yaw);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayRoll(prev => prev + (roll - prev) * 0.2);
      setDisplayYaw(prev => prev + (yaw - prev) * 0.2);
    }, 50);
    return () => clearInterval(interval);
  }, [roll, yaw]);

  // Standard rate turn is 3 degrees/second = aircraft at 15° bank
  const turnRate = Math.max(-20, Math.min(20, displayRoll / 15 * 20));
  
  // Slip/skid ball position (-1 to 1)
  const ballPosition = Math.max(-20, Math.min(20, displayYaw * 2));

  return (
    <div className="relative w-full aspect-square bg-black rounded-full border-4 border-gray-700 shadow-xl">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Turn marks */}
          <g>
            {/* Left standard rate */}
            <line x1="30" y1="80" x2="30" y2="95" stroke="white" strokeWidth="3" />
            {/* Left half rate */}
            <line x1="50" y1="85" x2="50" y2="95" stroke="white" strokeWidth="2" />
            {/* Center */}
            <line x1="100" y1="80" x2="100" y2="95" stroke="white" strokeWidth="3" />
            {/* Right half rate */}
            <line x1="150" y1="85" x2="150" y2="95" stroke="white" strokeWidth="2" />
            {/* Right standard rate */}
            <line x1="170" y1="80" x2="170" y2="95" stroke="white" strokeWidth="3" />
          </g>
          
          {/* Aircraft symbol */}
          <g transform={`rotate(${turnRate} 100 100)`}>
            {/* Fuselage */}
            <rect x="95" y="60" width="10" height="40" fill="white" stroke="black" strokeWidth="1" />
            
            {/* Wings */}
            <rect x="60" y="78" width="80" height="8" fill="white" stroke="black" strokeWidth="1" />
            
            {/* Tail */}
            <polygon points="100,60 95,50 105,50" fill="white" stroke="black" strokeWidth="1" />
          </g>
          
          {/* Slip/Skid indicator (lower half) */}
          <g transform="translate(0, 30)">
            {/* Tube */}
            <ellipse cx="100" cy="120" rx="40" ry="15" fill="none" stroke="white" strokeWidth="2" />
            <line x1="60" y1="120" x2="140" y2="120" stroke="white" strokeWidth="1" />
            
            {/* Reference marks */}
            <line x1="80" y1="115" x2="80" y2="125" stroke="white" strokeWidth="1" />
            <line x1="120" y1="115" x2="120" y2="125" stroke="white" strokeWidth="1" />
            
            {/* Ball */}
            <circle
              cx={100 + ballPosition}
              cy="120"
              r="8"
              fill="white"
              stroke="black"
              strokeWidth="2"
            />
          </g>
          
          {/* Text labels */}
          <text x="30" y="105" textAnchor="middle" fill="white" fontSize="10" fontFamily="monospace">
            L
          </text>
          <text x="170" y="105" textAnchor="middle" fill="white" fontSize="10" fontFamily="monospace">
            R
          </text>
          <text x="100" y="165" textAnchor="middle" fill="white" fontSize="10" fontFamily="monospace">
            2 MIN
          </text>
        </svg>
      </div>
      
      {/* Label */}
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <span className="text-white text-xs font-mono font-bold">TURN COORD</span>
      </div>
    </div>
  );
};
