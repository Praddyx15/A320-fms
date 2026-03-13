import React from "react";

const DataIndexPage: React.FC = () => {
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        DATA INDEX
      </div>
      
      <div className="space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-cyan">&lt;POSITION</span>
          <span className="text-cyan">IRS&gt;</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;WIND</span>
          <span className="text-cyan">GPS&gt;</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;WAYPOINTS</span>
          <span className="text-cyan">NAVAIDS&gt;</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;AIRPORTS</span>
          <span className="text-cyan">RUNWAYS&gt;</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-cyan">&lt;ROUTES</span>
          <span className="text-cyan">AIRWAYS&gt;</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="flex justify-between">
            <span className="text-cyan">&lt;STATUS</span>
            <span className="text-cyan">CLOSEST&gt;</span>
          </div>
        </div>
        
        <div className="mt-4 text-center text-white text-[10px]">
          DATABASE EXPIRY: 28 DEC 2025
        </div>
      </div>
    </div>
  );
};

export default DataIndexPage;
