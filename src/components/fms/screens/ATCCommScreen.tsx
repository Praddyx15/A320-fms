
import React from "react";
import { ScreenProps } from "../FMSScreen";

const ATCCommScreen: React.FC<ScreenProps> = ({ flightData, scratchpad }) => {
  const currentTime = new Date();
  const hours = currentTime.getHours().toString().padStart(2, '0');
  const minutes = currentTime.getMinutes().toString().padStart(2, '0');
  
  // Fallback values in case flightData isn't available
  const departure = flightData?.departure || "----";
  const destination = flightData?.destination || "----";
  const flightNumber = flightData?.flightNumber || "----";
  const callsign = flightData?.callsign || flightNumber || "UNKNOWN";
  
  return (
    <div className="h-full">
      <div className="grid grid-cols-2 text-center border-b border-green-500/30 pb-1">
        <div className="font-bold">ATC COMMUNICATIONS</div>
        <div className="text-right">UTC {hours}:{minutes}</div>
      </div>
      
      <div className="grid grid-cols-1 gap-2 mt-3">
        <div className="border border-green-500/30 p-2">
          <div className="text-cyan-400 text-center border-b border-green-500/20 pb-1">ACTIVE COMMS</div>
          <div className="grid grid-cols-3 mt-2">
            <div className="text-gray-400 text-xs">CURRENT ATC:</div>
            <div className="col-span-2 text-white">{departure} DEPARTURE</div>
            
            <div className="text-gray-400 text-xs">FREQUENCY:</div>
            <div className="col-span-2 text-white">119.250</div>
            
            <div className="text-gray-400 text-xs">CALLSIGN:</div>
            <div className="col-span-2 text-white">{callsign}</div>
            
            <div className="text-gray-400 text-xs">SQUAWK:</div>
            <div className="col-span-2 text-white">2275</div>
          </div>
        </div>
        
        <div className="border border-green-500/30 p-2">
          <div className="text-cyan-400 text-center border-b border-green-500/20 pb-1">RECENT MESSAGES</div>
          <div className="mt-2 space-y-1">
            <div className="text-amber-400 text-xs">&gt; {callsign} CONTACT APPROACH ON 124.525</div>
            <div className="text-green-400 text-xs">&lt; CONTACTING APPROACH 124.525, {callsign}</div>
            <div className="text-amber-400 text-xs">&gt; {callsign} DESCEND TO FL100</div>
            <div className="text-green-400 text-xs">&lt; DESCENDING TO FL100, {callsign}</div>
          </div>
        </div>
        
        <div className="border border-green-500/30 p-2">
          <div className="text-cyan-400 text-center border-b border-green-500/20 pb-1">MESSAGE COMPOSER</div>
          <div className="bg-gray-800 p-1 h-8 text-white mt-2">
            {scratchpad || ""}
          </div>
        </div>
      </div>
      
      <div className="mt-3 grid grid-cols-3 gap-1 text-xs">
        <div className="text-gray-400">PRESET MSGS:</div>
        <div className="text-white col-span-2">WILCO | UNABLE | STANDBY</div>
      </div>
    </div>
  );
};

export default ATCCommScreen;
