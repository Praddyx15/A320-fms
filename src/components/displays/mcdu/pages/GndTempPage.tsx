import React, { useState } from "react";
import { useStore } from "@/state/store";

const GndTempPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [gndTemp, setGndTemp] = useState(15);
  const [qnh, setQnh] = useState(1013);
  
  // Calculate pressure altitude and density altitude
  const fieldElev = 0; // Sea level
  const pressureAlt = fieldElev + (1013 - qnh) * 30;
  const isaTemp = 15 - (fieldElev / 1000) * 2;
  const isaDev = gndTemp - isaTemp;
  const densityAlt = pressureAlt + (120 * isaDev);
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        GND TEMP
      </div>
      
      <div className="space-y-2 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;GND TEMP</span>
          <span className="text-white">{gndTemp}°C</span>
        </div>
        
        <div className={`flex justify-between ${selectedLine === 1 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;QNH</span>
          <span className="text-white">{qnh}</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-2">
          <div className="text-center text-white mb-2">COMPUTED VALUES</div>
          
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>PRESS ALT</span>
              <span className="text-cyan">{Math.round(pressureAlt)} FT</span>
            </div>
            
            <div className="flex justify-between">
              <span>DENSITY ALT</span>
              <span className="text-cyan">{Math.round(densityAlt)} FT</span>
            </div>
            
            <div className="flex justify-between">
              <span>ISA DEV</span>
              <span className={isaDev >= 0 ? "text-amber" : "text-cyan"}>
                {isaDev >= 0 ? '+' : ''}{isaDev.toFixed(1)}°C
              </span>
            </div>
          </div>
        </div>
        
        <div className="mt-3 pt-2 border-t border-display-green/30">
          <div className="flex justify-between">
            <span>FIELD ELEV</span>
            <span className="text-white">{fieldElev} FT</span>
          </div>
          
          <div className="flex justify-between">
            <span>ISA @ FIELD</span>
            <span className="text-cyan">{isaTemp.toFixed(1)}°C</span>
          </div>
        </div>
        
        <div className="mt-3 text-[10px] text-center">
          <span className={densityAlt > 2000 ? "text-amber" : "text-display-green"}>
            {densityAlt > 2000 ? "⚠ HIGH DENSITY ALT" : "NORMAL CONDITIONS"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default GndTempPage;
