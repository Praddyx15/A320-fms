
import React from "react";
import { ScreenProps } from "../FMSScreen";

const ProgressScreen: React.FC<ScreenProps> = ({ flightData = {} }) => (
  <div className="h-full">
    <div className="grid grid-cols-3 text-center border-b border-green-500/30 pb-1">
      <div className="font-bold">POSITION</div>
      <div>UTC</div>
      <div className="text-right">12:35</div>
    </div>
    
    <div className="grid grid-cols-2 gap-2 mt-1">
      <div>
        <div className="flex justify-between">
          <span>LAT</span>
          <span className="text-white">N48°12.8'</span>
        </div>
        <div className="flex justify-between">
          <span>LONG</span>
          <span className="text-white">E007°48.2'</span>
        </div>
        <div className="flex justify-between mt-2">
          <span>TRACK</span>
          <span className="text-white">284°</span>
        </div>
        <div className="flex justify-between">
          <span>HDG</span>
          <span className="text-white">289°</span>
        </div>
      </div>
      
      <div>
        <div className="flex justify-between">
          <span>GS</span>
          <span className="text-white">425</span>
        </div>
        <div className="flex justify-between">
          <span>TAS</span>
          <span className="text-white">452</span>
        </div>
        <div className="flex justify-between mt-2">
          <span>WIND</span>
          <span className="text-white">275°/22</span>
        </div>
        <div className="flex justify-between">
          <span>SAT</span>
          <span className="text-white">-52°</span>
        </div>
      </div>
    </div>
    
    <div className="mt-2 border-t border-green-500/30 pt-1">
      <div className="flex justify-between text-sm">
        <span>FUEL REM</span>
        <span className="text-white">{(Number(flightData.fuelPlanned || 8500) * 0.7).toFixed(0)} KG</span>
      </div>
      <div className="flex justify-between text-sm">
        <span>ETA DEST</span>
        <span className="text-white">14:05z</span>
      </div>
    </div>
    
    <div className="mt-1">
      <div className="flex justify-between">
        <span>TO WPT</span>
        <span className="text-white">VESAN</span>
        <span className="text-white">12 NM</span>
      </div>
      <div className="flex justify-between">
        <span>NEXT</span>
        <span className="text-white">{flightData.destination || "LFPG"}</span>
        <span className="text-white">132 NM</span>
      </div>
    </div>
  </div>
);

export default ProgressScreen;
