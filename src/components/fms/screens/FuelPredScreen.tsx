
import React from "react";
import { ScreenProps } from "../FMSScreen";

const FuelPredScreen: React.FC<ScreenProps> = ({ flightData }) => {
  // Calculate fuel values based on flightData
  const fuelPlanned = flightData?.fuelPlanned ? Number(flightData.fuelPlanned) : 8500;
  const fuelReserve = flightData?.fuelReserve ? Number(flightData.fuelReserve) : 2000;
  const fuelRemaining = Math.round(fuelPlanned * 0.7); // Simulate 30% used
  
  // Waypoint fuel predictions
  const waypoints = [
    { name: "LANU2C", eta: "12:15", fuel: Math.round(fuelRemaining * 0.9) },
    { name: "WW230", eta: "12:35", fuel: Math.round(fuelRemaining * 0.7) },
    { name: "WW266", eta: "12:55", fuel: Math.round(fuelRemaining * 0.5) },
    { name: "DVOR", eta: "13:25", fuel: Math.round(fuelRemaining * 0.3) },
    { name: `${flightData?.destination || "LFPG"}`, eta: "14:05", fuel: Math.round(fuelRemaining * 0.1) },
  ];
  
  // Weather effects on fuel
  const headwind = 15; // knots
  const fuelImpact = Math.round((headwind / 10) * 100); // Simple calculation
  
  return (
    <div className="h-full">
      <div className="grid grid-cols-2 text-center border-b border-green-500/30 pb-1">
        <div className="font-bold">FUEL PRED</div>
        <div className="text-right">UTC 12:05</div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-2">
        <div>
          <div className="flex justify-between">
            <span>FOB</span>
            <span className="text-white">{fuelRemaining}</span>
          </div>
          <div className="flex justify-between">
            <span>EFOB</span>
            <span className="text-white">{Math.round(fuelRemaining * 0.1)}</span>
          </div>
          <div className="flex justify-between">
            <span>MIN DEST</span>
            <span className="text-white">{fuelReserve}</span>
          </div>
          <div className="flex justify-between">
            <span>EXTRA</span>
            <span className={`text-${Math.round(fuelRemaining * 0.1) > fuelReserve ? "green" : "red"}-400`}>
              {Math.round(fuelRemaining * 0.1) - fuelReserve}
            </span>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between">
            <span>GW</span>
            <span className="text-white">{(flightData?.zfw ? Number(flightData.zfw) : 58000) + fuelRemaining}</span>
          </div>
          <div className="flex justify-between">
            <span>WIND</span>
            <span className="text-white">{headwind > 0 ? "H" : "T"}{Math.abs(headwind)}</span>
          </div>
          <div className="flex justify-between">
            <span>IMPACT</span>
            <span className="text-white">+{fuelImpact}KG</span>
          </div>
        </div>
      </div>
      
      <div className="mt-3 border-t border-green-500/30 pt-1">
        <div className="text-center mb-1 text-xs">WAYPOINT PREDICTIONS</div>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="font-bold">WPT</div>
          <div className="font-bold">ETA</div>
          <div className="font-bold">FUEL</div>
        </div>
        
        {waypoints.map((waypoint, index) => (
          <div key={index} className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-green-400">{waypoint.name}</div>
            <div className="text-white">{waypoint.eta}</div>
            <div className={`text-${waypoint.fuel > Number(fuelReserve) ? "white" : "red-400"}`}>
              {waypoint.fuel}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-2 pt-1 text-center text-yellow-400 text-xs">
        {fuelRemaining < fuelPlanned * 0.4 ? "CONSIDER ALTERNATE FUEL PLANNING" : ""}
      </div>
    </div>
  );
};

export default FuelPredScreen;
