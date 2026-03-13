import React, { useState } from "react";
import { useStore } from "@/state/store";

const TropoPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [tropoAlt, setTropoAlt] = useState(36090);
  const [tropoTemp, setTropoTemp] = useState(-56);
  const [autoCalc, setAutoCalc] = useState(true);
  
  // Mock calculation based on latitude
  const latitude = 40; // N40°
  const calculatedTropo = Math.round(36000 + (90 - Math.abs(latitude)) * 200);
  const calculatedTemp = Math.round(-50 - (90 - Math.abs(latitude)) * 0.15);
  
  const handleAutoCalc = () => {
    setTropoAlt(calculatedTropo);
    setTropoTemp(calculatedTemp);
  };
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        TROPOPAUSE
      </div>
      
      <div className="space-y-2 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;ALTITUDE</span>
          <span className="text-white">{tropoAlt} FT</span>
        </div>
        
        <div className={`flex justify-between ${selectedLine === 1 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;TEMP</span>
          <span className="text-white">{tropoTemp}°C</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="flex justify-between">
            <span>MODE</span>
            <span className={autoCalc ? "text-display-green" : "text-white"}>
              {autoCalc ? "AUTO" : "MANUAL"}
            </span>
          </div>
        </div>
        
        <div className="mt-3 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-2">
          <div className="text-center text-white mb-2">AUTO-CALCULATE</div>
          <div className="text-[10px] space-y-1">
            <div className="flex justify-between">
              <span>LATITUDE</span>
              <span className="text-cyan">N{latitude}°</span>
            </div>
            <div className="flex justify-between">
              <span>CALC TROPO</span>
              <span className="text-cyan">{calculatedTropo} FT</span>
            </div>
            <div className="flex justify-between">
              <span>CALC TEMP</span>
              <span className="text-cyan">{calculatedTemp}°C</span>
            </div>
          </div>
          <div className="mt-2 text-center">
            <button 
              className="text-cyan hover:text-display-green"
              onClick={handleAutoCalc}
            >
              &lt;APPLY AUTO
            </button>
          </div>
        </div>
        
        <div className="mt-3 text-[10px] text-center text-white">
          Tropopause affects cruise performance and RVSM
        </div>
      </div>
    </div>
  );
};

export default TropoPage;
