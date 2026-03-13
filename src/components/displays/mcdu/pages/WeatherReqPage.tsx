import React, { useState } from "react";
import { useStore } from "@/state/store";
import { generateMockMETAR, generateMockTAF } from "@/lib/mocks/mcdu.mocks";

const WeatherReqPage: React.FC = () => {
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const [icao, setIcao] = useState("KJFK");
  const [wxType, setWxType] = useState<"METAR" | "TAF" | "SIGMET">("METAR");
  const [response, setResponse] = useState("");
  
  const history = [
    { time: "1345Z", icao: "EGLL", type: "METAR" },
    { time: "1320Z", icao: "LFPG", type: "TAF" }
  ];
  
  const handleRequest = () => {
    if (wxType === "METAR") {
      setResponse(generateMockMETAR(icao));
    } else if (wxType === "TAF") {
      setResponse(generateMockTAF(icao));
    } else {
      setResponse(`SIGMET ${icao} VALID 101200/101600 - OCCASIONAL SEV TURB FL280-FL350`);
    }
  };
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        WEATHER REQUEST
      </div>
      
      <div className="space-y-2 text-xs">
        <div className={`flex justify-between ${selectedLine === 0 ? 'bg-display-green/20' : ''}`}>
          <span className="text-cyan">&lt;ICAO</span>
          <span className="text-white font-bold">{icao}</span>
        </div>
        
        <div className="flex justify-around mt-3">
          <button 
            className={wxType === "METAR" ? "text-display-green" : "text-cyan"}
            onClick={() => setWxType("METAR")}
          >
            METAR
          </button>
          <button 
            className={wxType === "TAF" ? "text-display-green" : "text-cyan"}
            onClick={() => setWxType("TAF")}
          >
            TAF
          </button>
          <button 
            className={wxType === "SIGMET" ? "text-display-green" : "text-cyan"}
            onClick={() => setWxType("SIGMET")}
          >
            SIGMET
          </button>
        </div>
        
        <div className="text-center mt-2">
          <button 
            className="text-cyan hover:text-display-green"
            onClick={handleRequest}
          >
            &lt;REQUEST
          </button>
        </div>
        
        {response && (
          <div className="mt-3 pt-2 border-t border-display-green/30 bg-cockpit-dark/30 p-2">
            <div className="text-white text-[10px] font-mono leading-tight">
              {response}
            </div>
          </div>
        )}
        
        <div className="mt-3 pt-2 border-t border-display-green/30">
          <div className="text-center text-white mb-1 text-[10px]">
            REQUEST HISTORY
          </div>
          {history.map((item, idx) => (
            <div key={idx} className="flex justify-between text-[10px]">
              <span className="text-cyan">{item.time}</span>
              <span className="text-white">{item.icao}</span>
              <span className="text-display-green">{item.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherReqPage;
