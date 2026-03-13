import React, { useState } from "react";
import { useStore } from "@/state/store";
import { generateMockWind } from "@/lib/mocks/mcdu.mocks";

const WindPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  
  const windLayers = [
    { alt: 390, ...generateMockWind(39000), isa: -3 },
    { alt: 350, ...generateMockWind(35000), isa: -2 },
    { alt: 310, ...generateMockWind(31000), isa: 0 },
    { alt: 250, ...generateMockWind(25000), isa: +1 },
    { alt: 180, ...generateMockWind(18000), isa: +3 },
    { alt: 100, ...generateMockWind(10000), isa: +5 }
  ];
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        WIND
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="grid grid-cols-4 gap-2 text-[10px] text-white border-b border-display-green/30 pb-1">
          <span>FL</span>
          <span>DIR/SPD</span>
          <span>TEMP</span>
          <span>ISA</span>
        </div>
        
        {windLayers.map((layer, idx) => (
          <div 
            key={idx}
            className={`grid grid-cols-4 gap-2 text-[10px] ${selectedLine === idx ? 'bg-display-green/20' : ''}`}
          >
            <span className="text-white font-bold">{layer.alt}</span>
            <span className="text-cyan">
              {String(layer.direction).padStart(3, '0')}°/{layer.speed}
            </span>
            <span className="text-white">{layer.temp}°C</span>
            <span className={layer.isa >= 0 ? "text-amber" : "text-cyan"}>
              {layer.isa >= 0 ? '+' : ''}{layer.isa}
            </span>
          </div>
        ))}
        
        <div className="mt-3 pt-2 border-t border-display-green/30 text-[10px] text-center">
          <span className="text-cyan">&lt;EDIT to modify wind layer</span>
        </div>
      </div>
      
      <div className="absolute bottom-2 left-2 text-xs">
        <span className="text-cyan">&lt;RETURN</span>
      </div>
    </div>
  );
};

export default WindPage;
