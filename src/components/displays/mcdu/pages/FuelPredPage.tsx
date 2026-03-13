import React from "react";
import { useStore } from "@/state/store";

const FuelPredPage: React.FC = () => {
  const flightData = useStore((state) => state.flightData);
  const engineData = useStore((state) => state.engineData);
  
  const currentFuelFlow = engineData.fuelFlowLeft + engineData.fuelFlowRight;
  const fuelUsed = currentFuelFlow * 0.5; // simplified
  const fob = flightData.tripFuel - fuelUsed;
  
  // Estimate fuel at destination (simplified)
  const etd = 90; // minutes
  const predictedFuelAtDest = fob - (currentFuelFlow * etd / 60);
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        FUEL PRED
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span>FOB</span>
          <span className="text-white">{fob.toFixed(0)} KG</span>
        </div>
        
        <div className="flex justify-between">
          <span>FUEL FLOW</span>
          <span className="text-white">{currentFuelFlow.toFixed(0)} KG/H</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>DEST</span>
          <span className="text-white">{flightData.destination}</span>
        </div>
        
        <div className="flex justify-between">
          <span>EFOB</span>
          <span className="text-cyan">{predictedFuelAtDest.toFixed(0)} KG</span>
        </div>
        
        <div className="flex justify-between">
          <span>ETA</span>
          <span className="text-white">{new Date(Date.now() + etd * 60000).toISOString().substr(11, 5)}</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>ALTN</span>
          <span className="text-white">{flightData.alternate || '----'}</span>
        </div>
        
        <div className="flex justify-between">
          <span>EFOB</span>
          <span className="text-white">{(predictedFuelAtDest - flightData.alternateFuel).toFixed(0)} KG</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>FINAL</span>
          <span className="text-white">{flightData.finalReserve.toFixed(0)} KG</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>EXTRA</span>
          <span className={predictedFuelAtDest > flightData.finalReserve ? "text-display-green" : "text-red-500"}>
            {(predictedFuelAtDest - flightData.finalReserve).toFixed(0)} KG
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>TIME</span>
          <span className="text-white">{(etd / 60).toFixed(1)} HR</span>
        </div>
      </div>
    </div>
  );
};

export default FuelPredPage;
