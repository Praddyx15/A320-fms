import React, { useState } from "react";
import { useStore } from "@/state/store";
import { generateMockSTARs, generateMockRunways } from "@/lib/mocks/mcdu.mocks";

const ArrivalPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [selectedRunway, setSelectedRunway] = useState<string>("27L");
  const [selectedSTAR, setSelectedSTAR] = useState<string>("");
  
  const runways = generateMockRunways("EGLL");
  const stars = generateMockSTARs();
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        ARRIVAL AT EGLL
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span>RWY</span>
          <span className={`text-white font-bold ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
            {selectedRunway}&gt;
          </span>
        </div>
        
        <div className="mt-3 space-y-1">
          {stars.map((star, idx) => (
            <div 
              key={idx}
              className={`flex justify-between ${selectedLine === idx + 1 ? 'bg-display-green/20' : ''}`}
            >
              <span className="text-cyan">&lt;{star}</span>
              <span className={selectedSTAR === star ? "text-magenta" : ""}>
                {selectedSTAR === star ? "SELECTED" : ""}
              </span>
            </div>
          ))}
        </div>
        
        {selectedSTAR && (
          <div className="mt-3 pt-2 border-t border-display-green/30">
            <div className="text-white text-[10px]">
              LEG STRING: {selectedSTAR} → ILS27L
            </div>
          </div>
        )}
        
        <div className="mt-3 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-1">
          <div className="flex justify-between text-[10px]">
            <span>ILS FREQ</span>
            <span className="text-cyan">{runways[1].ils}</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span>COURSE</span>
            <span className="text-white">272°</span>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-2 left-2 right-2 flex justify-between text-xs">
        <span className="text-cyan">&lt;F-PLN</span>
        <span className="text-cyan">APPR&gt;</span>
      </div>
    </div>
  );
};

export default ArrivalPage;
