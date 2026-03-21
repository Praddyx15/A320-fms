import React, { useState } from "react";
import { useStore } from "@/state/store";
import { generateMockDistance, generateMockBearing, generateMockTime, generateMockFuel, generateMockWind } from "@/lib/mocks/mcdu.mocks";

const DirectToPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [directWaypoint, setDirectWaypoint] = useState<string>("");
  
  const currentPos = "N40°38.4' W073°46.7'";
  const distance = directWaypoint ? generateMockDistance("KJFK", directWaypoint) : 0;
  const bearing = generateMockBearing();
  const time = generateMockTime(distance);
  const fuel = generateMockFuel(distance);
  const wind = generateMockWind(35000);
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        DIR TO
      </div>
      
      <div className="space-y-1 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;WAYPOINT</span>
          <span className="text-white font-bold">{directWaypoint || "----"}</span>
        </div>
        
        <div className="flex justify-between mt-3">
          <span>CURR POS</span>
          <span className="text-cyan">{currentPos}</span>
        </div>
        
        {directWaypoint && (
          <div className="mt-3 pt-2 border-t border-display-green/30">
            <div className="text-center text-magenta mb-2">
              DIRECT TO: {directWaypoint}
            </div>
            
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
              <span>FUEL</span>
              <span className="text-white">{fuel} KG</span>
            </div>
            
            <div className="flex justify-between">
              <span>WIND</span>
              <span className="text-cyan">{wind.direction}°/{wind.speed}KT</span>
            </div>
          </div>
        )}
      </div>
      
      <div className="absolute bottom-2 left-2 text-xs">
        <span className="text-cyan">&lt;RETURN</span>
      </div>
    </div>
  );
};

export default DirectToPage;
