import React, { useState } from "react";
import { useStore } from "@/state/store";
import { generateMockDistance, generateMockBearing, generateMockTime, generateMockFuel, generateMockRunways } from "@/lib/mocks/mcdu.mocks";

const AlternatePage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [altIcao, setAltIcao] = useState("KJFK");
  
  const distance = generateMockDistance("EGLL", altIcao);
  const bearing = generateMockBearing();
  const time = generateMockTime(distance);
  const fuel = generateMockFuel(distance);
  const runways = generateMockRunways(altIcao);
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        ALTERNATE DEST
      </div>
      
      <div className="space-y-2 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;ICAO</span>
          <span className="text-white font-bold">{altIcao}</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="flex justify-between">
            <span>DIST</span>
            <span className="text-white">{distance} NM</span>
          </div>
          
          <div className="flex justify-between">
            <span>BRG</span>
            <span className="text-white">{bearing}</span>
          </div>
          
          <div className="flex justify-between">
            <span>TIME</span>
            <span className="text-white">{time}</span>
          </div>
          
          <div className="flex justify-between">
            <span>FUEL REQ</span>
            <span className="text-cyan">{fuel} KG</span>
          </div>
        </div>
        
        <div className="mt-3 pt-2 border-t border-display-green/30">
          <div className="text-center text-white mb-1">RUNWAYS</div>
          {runways.map((rwy, idx) => (
            <div key={idx} className="flex justify-between text-[10px]">
              <span>{rwy.name}</span>
              <span className="text-white">{rwy.length}M</span>
            </div>
          ))}
        </div>
        
        <div className="mt-3 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-1">
          <div className="text-[10px]">
            <div className="text-white mb-1">WEATHER</div>
            <div className="text-cyan">
              SCT025 BKN040<br/>
              WIND 250/15KT<br/>
              TEMP 18/12 Q1018
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-2 left-2 text-xs">
        <span className="text-cyan">&lt;RETURN</span>
      </div>
    </div>
  );
};

export default AlternatePage;
