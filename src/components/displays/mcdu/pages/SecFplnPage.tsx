import React, { useState } from "react";
import { useStore } from "@/state/store";

const SecFplnPage: React.FC = () => {
  const waypoints = useStore((state) => state.fmsState.waypoints);
  const [secActive, setSecActive] = useState(false);
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        <span className="text-amber">SEC F-PLN</span>
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="text-center text-amber mb-3">
          {secActive ? "SECONDARY ACTIVE" : "SECONDARY"}
        </div>
        
        {waypoints.slice(0, 5).map((wp, index) => (
          <div key={index} className="flex justify-between">
            <span className="text-white">{wp.name}</span>
            <span className="text-display-green">
              {wp.altitude > 0 ? `FL${Math.floor(wp.altitude / 100)}` : '-----'}
            </span>
          </div>
        ))}
        
        <div className="mt-4 pt-2 border-t border-display-green/30 space-y-1">
          <div className="flex justify-between">
            <span className="text-cyan">&lt;COPY ACT</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-cyan">&lt;ACTIVATE</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-cyan">&lt;ERASE</span>
          </div>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30 text-[10px] text-center">
          <span className="text-white">
            Secondary flight plan for what-if scenarios
          </span>
        </div>
      </div>
      
      <div className="absolute bottom-2 left-2 text-xs">
        <span className="text-cyan">&lt;F-PLN</span>
      </div>
    </div>
  );
};

export default SecFplnPage;
