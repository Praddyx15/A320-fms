import React, { useState } from "react";
import { useStore } from "@/state/store";
import { generateMockSIDs, generateMockRunways } from "@/lib/mocks/mcdu.mocks";

const DeparturePage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [selectedRunway, setSelectedRunway] = useState<string>("09L");
  const [selectedSID, setSelectedSID] = useState<string>("");
  
  const runways = generateMockRunways("KJFK");
  const sids = generateMockSIDs();
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        DEPARTURE FROM KJFK
      </div>
      
      <div className="space-y-1 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;RWY</span>
          <span className="text-white font-bold">{selectedRunway}</span>
        </div>
        
        <div className="mt-3 space-y-1">
          {sids.map((sid, idx) => (
            <div 
              key={idx}
              className={`flex justify-between ${selectedLine === idx + 1 ? 'bg-display-green/20' : ''}`}
            >
              <span className="text-cyan">&lt;{sid}</span>
              <span className={selectedSID === sid ? "text-magenta" : ""}>
                {selectedSID === sid ? "SELECTED" : ""}
              </span>
            </div>
          ))}
        </div>
        
        {selectedSID && (
          <div className="mt-3 pt-2 border-t border-display-green/30">
            <div className="text-white">
              TRANSITION: {selectedSID.slice(0, 5)}
            </div>
          </div>
        )}
        
        <div className="mt-3 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-1">
          <div className="flex justify-between text-[10px]">
            <span>RWY {selectedRunway}</span>
            <span className="text-white">{runways[0].length}M</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span>ILS</span>
            <span className="text-cyan">{runways[0].ils}</span>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-2 left-2 right-2 flex justify-between text-xs">
        <span className="text-cyan">&lt;F-PLN</span>
        <span className="text-cyan">PERF&gt;</span>
      </div>
    </div>
  );
};

export default DeparturePage;
