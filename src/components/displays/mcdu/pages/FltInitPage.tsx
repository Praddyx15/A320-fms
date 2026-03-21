import React, { useState } from "react";
import { useStore } from "@/state/store";

const FltInitPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [flightNumber, setFlightNumber] = useState("BA0123");
  const [company, setCompany] = useState("BRITISH AIRWAYS");
  
  const currentDate = new Date();
  const dateStr = currentDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
  const timeStr = currentDate.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false }) + 'Z';
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        FLT INIT MENU
      </div>
      
      <div className="space-y-2 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;FLT NBR</span>
          <span className="text-white font-bold">{flightNumber}</span>
        </div>
        
        <div className="flex justify-between">
          <span>COMPANY</span>
          <span className="text-cyan">{company}</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="flex justify-between">
            <span>DATE</span>
            <span className="text-white">{dateStr}</span>
          </div>
          
          <div className="flex justify-between">
            <span>UTC TIME</span>
            <span className="text-cyan">{timeStr}</span>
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
        
        <div className="mt-4 pt-2 border-t border-display-green/30 space-y-1">
          <div className="flex justify-between">
            <span className="text-cyan">&lt;ACFT TYPE</span>
            <span className="text-white">A320-214</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-cyan">&lt;REG</span>
            <span className="text-white">G-EUUU</span>
          </div>
        </div>
        
        <div className="mt-3 text-center text-[10px] text-display-green">
          FLIGHT INIT COMPLETE
        </div>
      </div>
    </div>
  );
};

export default FltInitPage;
