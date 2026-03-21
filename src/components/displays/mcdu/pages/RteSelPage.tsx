import React, { useState } from "react";
import { useStore } from "@/state/store";
import { generateMockRoutes } from "@/lib/mocks/mcdu.mocks";

const RteSelPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [selectedRoute, setSelectedRoute] = useState<string>("");
  
  const routes = generateMockRoutes();
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        ROUTE SELECTION
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="text-center text-white mb-2">
          COMPANY ROUTES
        </div>
        
        {routes.map((route, idx) => (
          <div key={idx} className="mb-2">
            <div 
              className={`flex justify-between ${selectedLine === idx ? 'bg-display-green/20' : ''}`}
            >
              <span className="text-cyan">&lt;{route.id}</span>
              <span className={selectedRoute === route.id ? "text-magenta" : ""}>
                {selectedRoute === route.id ? "●" : ""}
              </span>
            </div>
            <div className="text-[10px] ml-2 space-y-0">
              <div className="flex justify-between">
                <span>{route.from} → {route.to}</span>
                <span className="text-white">{route.distance} NM</span>
              </div>
              <div className="flex justify-between">
                <span>TIME</span>
                <span className="text-cyan">{route.time}</span>
              </div>
            </div>
          </div>
        ))}
        
        {selectedRoute && (
          <div className="mt-4 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-2">
            <div className="text-center text-white mb-1">ROUTE PREVIEW</div>
            <div className="text-[10px] text-cyan">
              KJFK DCT HAPIE DCT MUSKS N123A ETARI<br/>
              DCT RESNO DCT RATSU DCT VENER DCT EGLL
            </div>
          </div>
        )}
      </div>
      
      <div className="absolute bottom-2 left-2 right-2 flex justify-between text-xs">
        <span className="text-cyan">&lt;INSERT</span>
        <span className="text-cyan">RETURN&gt;</span>
      </div>
    </div>
  );
};

export default RteSelPage;
