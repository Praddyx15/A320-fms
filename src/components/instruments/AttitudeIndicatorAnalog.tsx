import React, { useEffect, useState } from 'react';

interface AttitudeIndicatorAnalogProps {
  pitch: number; // degrees
  roll: number; // degrees
}

export const AttitudeIndicatorAnalog: React.FC<AttitudeIndicatorAnalogProps> = ({ pitch, roll }) => {
  const [displayPitch, setDisplayPitch] = useState(pitch);
  const [displayRoll, setDisplayRoll] = useState(roll);

  // Smooth transition
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayPitch(prev => prev + (pitch - prev) * 0.2);
      setDisplayRoll(prev => prev + (roll - prev) * 0.2);
    }, 50);
    return () => clearInterval(interval);
  }, [pitch, roll]);

  // Clamp pitch for display
  const clampedPitch = Math.max(-30, Math.min(30, displayPitch));
  const pitchOffset = (clampedPitch / 30) * 60; // Scale pitch to pixels

  return (
    <div className="relative w-full aspect-square bg-gray-900 rounded-full border-4 border-gray-700 shadow-xl overflow-hidden">
      {/* Rotating inner sphere */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `rotate(${displayRoll}deg)`,
          transition: 'transform 0.1s linear',
        }}
      >
        <div
          className="relative w-[200%] h-[200%]"
          style={{
            transform: `translateY(${pitchOffset}px)`,
            transition: 'transform 0.1s linear',
          }}
        >
          {/* Sky */}
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-sky-400 to-sky-600" />
          
          {/* Ground */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-b from-amber-800 to-amber-950" />
          
          {/* Horizon line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-white transform -translate-y-1/2" />
          
          {/* Pitch ladder */}
          {[-30, -20, -10, 10, 20, 30].map(angle => {
            const offset = (angle / 30) * 60;
            return (
              <div
                key={angle}
                className="absolute left-1/2 transform -translate-x-1/2"
                style={{ top: `calc(50% - ${offset}px)` }}
              >
                <div className="flex items-center gap-2">
                  <div className={`h-0.5 ${angle > 0 ? 'w-8' : 'w-12'} bg-white`} />
                  <span className="text-white text-xs font-mono font-bold">{Math.abs(angle)}</span>
                  <div className={`h-0.5 ${angle > 0 ? 'w-8' : 'w-12'} bg-white`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Fixed aircraft symbol (center) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-1/2 h-1/2">
          {/* Center dot */}
          <circle cx="50" cy="50" r="3" fill="yellow" />
          
          {/* Wings */}
          <line x1="20" y1="50" x2="45" y2="50" stroke="yellow" strokeWidth="3" />
          <line x1="55" y1="50" x2="80" y2="50" stroke="yellow" strokeWidth="3" />
          
          {/* Center bar */}
          <line x1="45" y1="50" x2="55" y2="50" stroke="yellow" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Bank angle markings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {[0, 10, 20, 30, 45, 60].map(angle => {
            return [-angle, angle].map(a => {
              if (a === 0) return null;
              const rad = ((a - 90) * Math.PI) / 180;
              const x = 100 + 85 * Math.cos(rad);
              const y = 100 + 85 * Math.sin(rad);
              return (
                <g key={a}>
                  <line
                    x1="100"
                    y1="10"
                    x2="100"
                    y2={[10, 20, 30].includes(Math.abs(a)) ? "20" : "15"}
                    stroke="white"
                    strokeWidth="2"
                    transform={`rotate(${a} 100 100)`}
                  />
                </g>
              );
            });
          })}
          
          {/* Roll indicator triangle */}
          <polygon
            points="100,5 95,15 105,15"
            fill="yellow"
          />
        </svg>
      </div>
      
      {/* Label */}
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <span className="text-white text-xs font-mono font-bold bg-black/60 px-2 py-1 rounded">
          ATTITUDE
        </span>
      </div>
    </div>
  );
};
