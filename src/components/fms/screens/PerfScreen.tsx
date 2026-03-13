
import React from "react";
import { ScreenProps } from "../FMSScreen";

const PerfScreen: React.FC<ScreenProps> = ({ flightData }) => {
  // Calculate some values based on flightData if available
  const fuelPlanned = flightData?.fuelPlanned ? Number(flightData.fuelPlanned) : 8500;
  const zfw = flightData?.zfw ? Number(flightData.zfw) : 58000;
  const v1 = 138;
  const vr = 144;
  const v2 = 149;
  const takeoffWeight = zfw + fuelPlanned;
  const flexTemp = 58;
  
  // Extended fuel info
  const fuelFlow = 2800; // kg/h per engine
  const fuelUsed = Math.round(fuelPlanned * 0.3); // Simulate 30% used
  const fuelRemaining = fuelPlanned - fuelUsed;
  const fuelToDestination = Math.round(fuelRemaining * 0.7);
  const enduranceHours = Math.floor(fuelRemaining / (fuelFlow * 2));
  const enduranceMinutes = Math.round(((fuelRemaining / (fuelFlow * 2)) - enduranceHours) * 60);

  return (
    <div className="h-full relative">
      {/* Tab selection at top */}
      <div className="grid grid-cols-3 text-center border-b border-green-500/30 pb-1 mb-1">
        <div className="font-bold text-cyan-400">TAKEOFF</div>
        <div className="text-gray-400">APPROACH</div>
        <div className="text-gray-400">FUEL</div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-1">
        <div>
          <div className="flex justify-between">
            <span>V1</span>
            <span className="text-white">{v1}</span>
          </div>
          <div className="flex justify-between">
            <span>VR</span>
            <span className="text-white">{vr}</span>
          </div>
          <div className="flex justify-between">
            <span>V2</span>
            <span className="text-white">{v2}</span>
          </div>
          <div className="flex justify-between mt-2">
            <span>FLAPS/THS</span>
            <span className="text-white">1+F/UP0.0</span>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between">
            <span>TRANS ALT</span>
            <span className="text-white">5000</span>
          </div>
          <div className="flex justify-between">
            <span>THR RED/ACC</span>
            <span className="text-white">1500/1500</span>
          </div>
          <div className="flex justify-between mt-2">
            <span>FLEX TO TEMP</span>
            <span className="text-white">{flexTemp}°C</span>
          </div>
        </div>
      </div>
      
      <div className="mt-3 border-t border-green-500/30 pt-1">
        <div className="flex justify-between">
          <span>ENG OUT ACC</span>
          <span className="text-white">1220</span>
        </div>
        <div className="flex justify-between">
          <span>TO WEIGHT</span>
          <span className="text-white">{takeoffWeight} KG</span>
        </div>
        <div className="flex justify-between">
          <span>CG</span>
          <span className="text-white">25.6%</span>
        </div>
      </div>
      
      {/* FUEL info (hidden until user selects the FUEL tab) */}
      <div className="absolute inset-0 pt-8 hidden">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="flex justify-between">
              <span>FOB</span>
              <span className="text-white">{fuelRemaining} KG</span>
            </div>
            <div className="flex justify-between">
              <span>F. USED</span>
              <span className="text-white">{fuelUsed} KG</span>
            </div>
            <div className="flex justify-between">
              <span>F. FLOW</span>
              <span className="text-white">{fuelFlow} KG/H</span>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between">
              <span>F. TO DEST</span>
              <span className="text-white">{fuelToDestination} KG</span>
            </div>
            <div className="flex justify-between">
              <span>ENDURANCE</span>
              <span className="text-white">{enduranceHours}H{enduranceMinutes}</span>
            </div>
            <div className="flex justify-between">
              <span>EXTRA</span>
              <span className="text-white">{fuelRemaining - fuelToDestination} KG</span>
            </div>
          </div>
        </div>
        
        <div className="mt-3 border-t border-green-500/30 pt-1">
          <div className="flex justify-between">
            <span>EFFICIENCY</span>
            <span className="text-white">0.078 KG/NM</span>
          </div>
          <div className="flex justify-between">
            <span>AVG F.FLOW</span>
            <span className="text-white">{Math.round(fuelUsed / 0.5)} KG/H</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerfScreen;
