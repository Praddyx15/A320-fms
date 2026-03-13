import React, { useState } from "react";
import { useStore } from "@/state/store";

const PerfApprPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [qnh, setQnh] = useState(1013);
  const [temp, setTemp] = useState(15);
  const [magVar, setMagVar] = useState(3);
  
  const landingWeight = 62500;
  const vapp = 138;
  const vls = 130;
  const vf = 128;
  const vs = 124;
  const greenDot = 151;
  const landingDist = 1850;
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        PERF APPR
      </div>
      
      <div className="space-y-2 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;QNH</span>
          <span className="text-white">{qnh}</span>
        </div>
        
        <div className={`flex justify-between ${selectedLine === 1 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;TEMP</span>
          <span className="text-white">{temp}°C</span>
        </div>
        
        <div className={`flex justify-between ${selectedLine === 2 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;MAG VAR</span>
          <span className="text-cyan">{magVar}°W</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="flex justify-between">
            <span>LDG WT</span>
            <span className="text-white">{landingWeight} KG</span>
          </div>
        </div>
        
        <div className="mt-3 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-2">
          <div className="text-center text-white mb-2">APPROACH SPEEDS</div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            <div className="flex justify-between">
              <span>VAPP</span>
              <span className="text-display-green">{vapp}</span>
            </div>
            <div className="flex justify-between">
              <span>VLS</span>
              <span className="text-cyan">{vls}</span>
            </div>
            <div className="flex justify-between">
              <span>VF</span>
              <span className="text-display-green">{vf}</span>
            </div>
            <div className="flex justify-between">
              <span>VS</span>
              <span className="text-display-green">{vs}</span>
            </div>
            <div className="flex justify-between col-span-2">
              <span>GREEN DOT</span>
              <span className="text-display-green">{greenDot}</span>
            </div>
          </div>
        </div>
        
        <div className="mt-3 flex justify-between">
          <span>LDG DIST</span>
          <span className="text-white">{landingDist} M</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;FLAPS</span>
          <span className="text-white">FULL</span>
        </div>
      </div>
    </div>
  );
};

export default PerfApprPage;
