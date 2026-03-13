
import React from "react";

interface NavDisplayProps {
  className?: string;
}

const NavDisplay: React.FC<NavDisplayProps> = ({ className }) => {
  return (
    <div className={`bg-black rounded-sm border-2 border-gray-700 ${className}`}>
      <div className="relative w-full h-full">
        {/* Circular display background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[90%] h-[90%] rounded-full border border-green-500/30"></div>
          <div className="w-[60%] h-[60%] rounded-full border border-green-500/30"></div>
          <div className="w-[30%] h-[30%] rounded-full border border-green-500/30"></div>
        </div>
        
        {/* Compass markings */}
        <div className="absolute inset-0">
          {[...Array(36)].map((_, i) => (
            <div 
              key={i} 
              className="absolute top-[5%] left-1/2 h-[45%] flex flex-col items-center" 
              style={{ 
                transform: `translateX(-50%) rotate(${i * 10}deg)`,
                transformOrigin: 'bottom center'
              }}
            >
              {i % 3 === 0 && (
                <span className="text-white text-xs" style={{ transform: `rotate(${-i * 10}deg)` }}>
                  {i === 0 ? '0' : i === 9 ? '9' : i === 18 ? '18' : i === 27 ? '27' : i / 3}
                </span>
              )}
              <div className={`w-[1px] h-[8px] bg-green-500 ${i % 3 === 0 ? 'h-[12px]' : ''}`}></div>
            </div>
          ))}
        </div>
        
        {/* Aircraft symbol */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-6 h-[2px] bg-yellow-300"></div>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full">
              <div className="w-[2px] h-3 bg-yellow-300"></div>
            </div>
          </div>
        </div>
        
        {/* Route visualization */}
        <div className="absolute inset-0">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 50,50 L 65,35 L 75,30 L 85,20" stroke="green" strokeWidth="0.5" fill="none" />
            
            {/* Waypoints */}
            <g>
              <circle cx="65" cy="35" r="1" fill="green" />
              <text x="67" y="35" fill="green" fontSize="3">WGM</text>
            </g>
            <g>
              <circle cx="75" cy="30" r="1" fill="green" />
              <text x="77" y="30" fill="green" fontSize="3">UW266</text>
            </g>
            <g>
              <circle cx="85" cy="20" r="1" fill="cyan" />
              <text x="87" y="20" fill="cyan" fontSize="3">BRK</text>
            </g>
            
            {/* Current position indicator */}
            <g>
              <circle cx="50" cy="50" r="1" fill="yellow" />
              <text x="40" y="55" fill="green" fontSize="3">+4080</text>
              <text x="53" y="60" fill="magenta" fontSize="2.5">205°</text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default NavDisplay;
