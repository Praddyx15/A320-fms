import React, { useState } from "react";
import { useStore } from "@/state/store";

const PerfCrzPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [cruiseFl, setCruiseFl] = useState(350);
  
  const optFl = 370;
  const maxFl = 410;
  const recFl = 370;
  const stepUp = 390;
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        PERF CRZ
      </div>
      
      <div className="space-y-2 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;CRZ FL</span>
          <span className="text-white font-bold">{cruiseFl}</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30 space-y-1">
          <div className="flex justify-between">
            <span>OPT FL</span>
            <span className="text-cyan">FL{optFl}</span>
          </div>
          
          <div className="flex justify-between">
            <span>MAX FL</span>
            <span className="text-magenta">FL{maxFl}</span>
          </div>
          
          <div className="flex justify-between">
            <span>REC FL</span>
            <span className="text-display-green">FL{recFl}</span>
          </div>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-2">
          <div className="text-center text-white mb-1">STEP CLIMB</div>
          <div className="flex justify-between">
            <span>TO FL</span>
            <span className="text-display-green">{stepUp}</span>
          </div>
          <div className="flex justify-between">
            <span>DIST</span>
            <span className="text-white">245 NM</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span className="text-amber">FUEL BENEFIT: +180 KG</span>
          </div>
        </div>
        
        <div className="mt-3 flex justify-between">
          <span>MACH</span>
          <span className="text-cyan">.78</span>
        </div>
        
        <div className="flex justify-between">
          <span>LRC SPEED</span>
          <span className="text-cyan">M.78</span>
        </div>
      </div>
      
      <div className="absolute bottom-2 right-2 text-xs">
        <span className="text-cyan">DES&gt;</span>
      </div>
    </div>
  );
};

export default PerfCrzPage;
