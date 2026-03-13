import React from "react";
import { useStore } from "@/state/store";

const WeatherPage: React.FC = () => {
  const flightData = useStore((state) => state.flightData);
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        WEATHER INFO
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span>STATION</span>
          <span className="text-white">{flightData.departure}</span>
        </div>
        
        <div className="mt-2 text-white text-[10px] leading-tight">
          METAR {flightData.departure} 121350Z<br/>
          27015KT 9999 FEW035<br/>
          SCT250 08/M02 Q1015<br/>
          NOSIG
        </div>
        
        <div className="flex justify-between mt-2">
          <span>TAF</span>
          <span className="text-cyan">AVAIL</span>
        </div>
        
        <div className="flex justify-between mt-2">
          <span>DEST WX</span>
          <span className="text-white">{flightData.destination}</span>
        </div>
        
        <div className="mt-2 text-white text-[10px] leading-tight">
          METAR {flightData.destination} 121350Z<br/>
          09008KT CAVOK 12/05<br/>
          Q1018 NOSIG
        </div>
        
        <div className="flex justify-between mt-2">
          <span>WIND ALOFT</span>
          <span className="text-white">FL320</span>
        </div>
        
        <div className="flex justify-between">
          <span>DIR/SPD</span>
          <span className="text-cyan">270/85KT</span>
        </div>
        
        <div className="flex justify-between">
          <span>TEMP</span>
          <span className="text-white">-48°C</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherPage;
