import React from "react";
import { useStore } from "@/state/store";

const ProgPage: React.FC = () => {
  const flightData = useStore((state) => state.flightData);
  const controlsState = useStore((state) => state.controlsState);
  const waypoints = useStore((state) => state.fmsState.waypoints);
  const engineData = useStore((state) => state.engineData);
  
  // Calculate estimated position (simplified)
  const currentLat = waypoints[0]?.lat || 50.0379;
  const currentLon = waypoints[0]?.lon || 8.5622;
  
  // Calculate fuel remaining
  const fuelUsed = (engineData.fuelFlowLeft + engineData.fuelFlowRight) * 0.5; // simplified
  const fuelRemaining = flightData.tripFuel - fuelUsed;
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        PROGRESS
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span>UTC</span>
          <span className="text-white">{new Date().toISOString().substr(11, 5)}</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>LAT</span>
          <span className="text-white">{currentLat.toFixed(4)}°</span>
        </div>
        
        <div className="flex justify-between">
          <span>LON</span>
          <span className="text-white">{currentLon.toFixed(4)}°</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>TRK</span>
          <span className="text-white">{controlsState.heading.toFixed(0)}°</span>
        </div>
        
        <div className="flex justify-between">
          <span>HDG</span>
          <span className="text-white">{controlsState.heading.toFixed(0)}°</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>GS</span>
          <span className="text-white">{controlsState.groundSpeed.toFixed(0)} KT</span>
        </div>
        
        <div className="flex justify-between">
          <span>TAS</span>
          <span className="text-white">{controlsState.ias.toFixed(0)} KT</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>WIND</span>
          <span className="text-white">270/15</span>
        </div>
        
        <div className="flex justify-between">
          <span>SAT</span>
          <span className="text-white">-45°C</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>FOB</span>
          <span className="text-white">{fuelRemaining.toFixed(0)} KG</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>NEXT</span>
          <span className="text-white">{waypoints[1]?.name || '----'}</span>
        </div>
        
        <div className="flex justify-between">
          <span>ETA</span>
          <span className="text-white">{new Date(Date.now() + 3600000).toISOString().substr(11, 5)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProgPage;
