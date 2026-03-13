import React from "react";
import { useStore } from "@/state/store";

const SysStatusPage: React.FC = () => {
  const engineData = useStore((state) => state.engineData);
  const flightData = useStore((state) => state.flightData);
  
  const engine1Status = engineData.n1Left > 0 ? "NORM" : "OFF";
  const engine2Status = engineData.n1Right > 0 ? "NORM" : "OFF";
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        SYS STATUS
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span>ENG 1</span>
          <span className={engine1Status === "NORM" ? "text-display-green" : "text-amber-500"}>
            {engine1Status}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>N1</span>
          <span className="text-white">{engineData.n1Left.toFixed(1)}%</span>
        </div>
        
        <div className="flex justify-between">
          <span>EGT</span>
          <span className="text-white">{engineData.egtLeft.toFixed(0)}°C</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>ENG 2</span>
          <span className={engine2Status === "NORM" ? "text-display-green" : "text-amber-500"}>
            {engine2Status}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>N1</span>
          <span className="text-white">{engineData.n1Right.toFixed(1)}%</span>
        </div>
        
        <div className="flex justify-between">
          <span>EGT</span>
          <span className="text-white">{engineData.egtRight.toFixed(0)}°C</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>HYD G</span>
          <span className="text-display-green">NORM</span>
        </div>
        
        <div className="flex justify-between">
          <span>HYD B</span>
          <span className="text-display-green">NORM</span>
        </div>
        
        <div className="flex justify-between">
          <span>HYD Y</span>
          <span className="text-display-green">NORM</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>ELEC</span>
          <span className="text-display-green">NORM</span>
        </div>
        
        <div className="flex justify-between">
          <span>FUEL</span>
          <span className="text-white">{flightData.tripFuel.toFixed(0)} KG</span>
        </div>
      </div>
    </div>
  );
};

export default SysStatusPage;
