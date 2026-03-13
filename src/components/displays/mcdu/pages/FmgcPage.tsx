import React, { useState } from "react";

const FmgcPage: React.FC = () => {
  const [independent, setIndependent] = useState(false);
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        FMGC
      </div>
      
      <div className="space-y-2 text-xs">
        <div className="grid grid-cols-2 gap-4">
          <div className="border border-display-green/30 p-2">
            <div className="text-center text-white mb-2">FMGC 1</div>
            <div className="space-y-1 text-[10px]">
              <div className="flex justify-between">
                <span>STATUS</span>
                <span className="text-display-green">NORMAL</span>
              </div>
              <div className="flex justify-between">
                <span>MODE</span>
                <span className="text-cyan">NAV</span>
              </div>
              <div className="flex justify-between">
                <span>PERF</span>
                <span className="text-display-green">OK</span>
              </div>
            </div>
          </div>
          
          <div className="border border-display-green/30 p-2">
            <div className="text-center text-white mb-2">FMGC 2</div>
            <div className="space-y-1 text-[10px]">
              <div className="flex justify-between">
                <span>STATUS</span>
                <span className="text-display-green">NORMAL</span>
              </div>
              <div className="flex justify-between">
                <span>MODE</span>
                <span className="text-cyan">NAV</span>
              </div>
              <div className="flex justify-between">
                <span>PERF</span>
                <span className="text-display-green">OK</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="flex justify-between">
            <span>CROSS FILL</span>
            <span className="text-display-green">ACTIVE</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-cyan">&lt;INDEPENDENT</span>
            <span className={independent ? "text-amber" : "text-cyan"}>
              {independent ? "ON" : "OFF"}
            </span>
          </div>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="flex justify-between text-[10px]">
            <span>DATABASE</span>
            <span className="text-white">AIRAC 2513</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span>EXPIRY</span>
            <span className="text-cyan">28 DEC 2025</span>
          </div>
        </div>
        
        <div className="mt-3 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-1">
          <div className="text-center text-white text-[10px] mb-1">
            SOFTWARE VERSION
          </div>
          <div className="text-center text-cyan text-[10px]">
            FMGC: V12.3.1
          </div>
        </div>
      </div>
    </div>
  );
};

export default FmgcPage;
