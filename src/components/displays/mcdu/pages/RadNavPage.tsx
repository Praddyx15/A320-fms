import React from "react";

const RadNavPage: React.FC = () => {
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        RAD NAV
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span>VOR1</span>
          <span className="text-cyan">113.90</span>
        </div>
        
        <div className="flex justify-between">
          <span>CRS</span>
          <span className="text-white">270°</span>
        </div>
        
        <div className="flex justify-between">
          <span>IDENT</span>
          <span className="text-white">FFM</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>VOR2</span>
          <span className="text-cyan">117.30</span>
        </div>
        
        <div className="flex justify-between">
          <span>CRS</span>
          <span className="text-white">090°</span>
        </div>
        
        <div className="flex justify-between">
          <span>IDENT</span>
          <span className="text-white">LBU</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>ADF1</span>
          <span className="text-white">----</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>ADF2</span>
          <span className="text-white">----</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>LS</span>
          <span className="text-cyan">109.90</span>
        </div>
        
        <div className="flex justify-between">
          <span>CRS</span>
          <span className="text-white">253°</span>
        </div>
      </div>
    </div>
  );
};

export default RadNavPage;
