
import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface RangeSelectorProps {
  className?: string;
}

const RangeSelector: React.FC<RangeSelectorProps> = ({ className }) => {
  const [rangeIndex, setRangeIndex] = useState(2); // Default to 80nm
  const ranges = [20, 40, 80, 160, 320];
  
  const handleRangeClick = (index: number) => {
    setRangeIndex(index);
  };
  
  return (
    <div className={`${className}`}>
      <div className="flex items-center justify-center relative w-full h-20">
        <div className="h-full w-4 bg-gray-800 rounded-full border border-gray-700 relative">
          {/* Current selection indicator */}
          <div 
            className="absolute -right-2 transform -translate-y-1/2 w-4 h-4 z-10"
            style={{ top: `${10 + rangeIndex * 20}%` }}
          >
            <div className="h-[2px] w-full bg-white"></div>
          </div>
          
          {/* Range markers - now interactive */}
          {ranges.map((range, index) => (
            <div 
              key={range}
              className={cn(
                "absolute -right-6 text-xs cursor-pointer transition-colors",
                rangeIndex === index ? "text-green-500 font-bold" : "text-white"
              )}
              style={{ top: `${10 + index * 20}%` }}
              onClick={() => handleRangeClick(index)}
            >
              {range}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RangeSelector;
