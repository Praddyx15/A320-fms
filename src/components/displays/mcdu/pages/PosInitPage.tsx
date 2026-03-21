import React, { useState } from "react";
import { useStore } from "@/state/store";
import { generateMockPosition } from "@/lib/mocks/mcdu.mocks";

const PosInitPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [manualPos, setManualPos] = useState({ lat: "", lon: "" });
  
  const irsPos = generateMockPosition();
  const gpsPos = generateMockPosition();
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        POSITION INIT
      </div>
      
      <div className="space-y-2 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;LAT</span>
          <span className="text-white">{manualPos.lat || "___°__._ _"}</span>
        </div>
        
        <div className={`flex justify-between ${selectedLine === 1 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;LON</span>
          <span className="text-white">{manualPos.lon || "____°__._ _"}</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="text-center text-white mb-2">IRS POSITION</div>
          <div className="flex justify-between">
            <span>LAT/LON</span>
            <span className="text-cyan">{irsPos.lat}</span>
          </div>
          <div className="flex justify-end">
            <span className="text-cyan">{irsPos.lon}</span>
          </div>
        </div>
        
        <div className="mt-3 pt-2 border-t border-display-green/30">
          <div className="text-center text-white mb-2">GPS POSITION</div>
          <div className="flex justify-between">
            <span>LAT/LON</span>
            <span className="text-cyan">{gpsPos.lat}</span>
          </div>
          <div className="flex justify-end">
            <span className="text-cyan">{gpsPos.lon}</span>
          </div>
        </div>
        
        <div className="mt-3 text-[10px] text-center">
          <span className="text-amber">Format: N/S DD°MM.M' E/W DDD°MM.M'</span>
        </div>
      </div>
      
      <div className="absolute bottom-2 left-2 text-xs">
        <span className="text-cyan">&lt;RETURN</span>
      </div>
    </div>
  );
};

export default PosInitPage;
