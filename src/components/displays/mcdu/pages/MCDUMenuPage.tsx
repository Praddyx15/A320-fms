import React from "react";

const MCDUMenuPage: React.FC = () => {
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        MCDU MENU
      </div>
      
      <div className="space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-cyan">&lt;FMGC</span>
          <span className="text-cyan">AIDS&gt;</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;ACARS</span>
          <span className="text-cyan">ATSU&gt;</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;AIDS</span>
          <span className="text-cyan">CFG&gt;</span>
        </div>
        
        <div className="flex justify-between mt-4">
          <span className="text-white">PRINT</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;FUNCTION</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;MCDU STATUS</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30 text-center text-white">
          SOFTWARE VERSION
          <div className="text-[10px] mt-1">
            FMGS: V3.12.1<br/>
            MCDU: V2.08.5
          </div>
        </div>
      </div>
    </div>
  );
};

export default MCDUMenuPage;
