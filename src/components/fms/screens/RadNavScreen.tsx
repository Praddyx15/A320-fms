
import React, { useState } from "react";
import { ScreenProps } from "../FMSScreen";

interface NavAid {
  type: "VOR" | "ILS" | "NDB";
  id: string;
  freq: string;
  course: string;
  status: "ACTIVE" | "STBY" | "OFF";
}

const RadNavScreen: React.FC<ScreenProps> = ({ flightData }) => {
  const [navAids, setNavAids] = useState<NavAid[]>([
    { type: "VOR", id: "FRD", freq: "114.00", course: "264", status: "ACTIVE" },
    { type: "ILS", id: "LPG", freq: "109.95", course: "090", status: "STBY" },
    { type: "VOR", id: "EPL", freq: "117.30", course: "---", status: "STBY" },
    { type: "NDB", id: "MN", freq: "371", course: "---", status: "OFF" },
  ]);
  
  const [selectedNavAid, setSelectedNavAid] = useState<number | null>(null);
  const [scratchpad, setScratchpad] = useState("");
  
  const handleNavAidClick = (index: number) => {
    setSelectedNavAid(index === selectedNavAid ? null : index);
    setScratchpad(index === selectedNavAid ? "" : `${navAids[index].type} ${navAids[index].id} SELECTED`);
  };
  
  const toggleStatus = (index: number) => {
    const updated = [...navAids];
    const currentStatus = updated[index].status;
    
    // Cycle through statuses
    if (currentStatus === "ACTIVE") updated[index].status = "STBY";
    else if (currentStatus === "STBY") updated[index].status = "OFF";
    else updated[index].status = "ACTIVE";
    
    setNavAids(updated);
    setScratchpad(`${updated[index].type} ${updated[index].id} ${updated[index].status}`);
    setTimeout(() => setScratchpad(""), 2000);
  };

  return (
    <div className="h-full relative">
      <div className="grid grid-cols-3 text-center border-b border-green-500/30 pb-1 mb-1">
        <div className="font-bold">RAD NAV</div>
        <div>FREQ</div>
        <div className="text-right">{flightData?.destination || "LFPG"}</div>
      </div>
      
      {navAids.map((navAid, index) => (
        <div 
          key={index}
          className={`flex items-center justify-between py-1 ${
            selectedNavAid === index ? "bg-blue-900/30" : ""
          } cursor-pointer hover:bg-blue-900/20`}
          onClick={() => handleNavAidClick(index)}
        >
          <div className="flex items-center">
            <span className={`mr-2 ${
              navAid.status === "ACTIVE" ? "text-green-400" : 
              navAid.status === "STBY" ? "text-yellow-400" : "text-gray-500"
            }`}>
              •
            </span>
            <span className="text-white">{navAid.type} {navAid.id}</span>
          </div>
          
          <div className="flex items-center">
            <span className="text-white mr-3">{navAid.freq}</span>
            <span 
              className={`px-1 text-xs rounded ${
                navAid.status === "ACTIVE" ? "bg-green-900 text-green-400" : 
                navAid.status === "STBY" ? "bg-yellow-900/50 text-yellow-400" : "bg-gray-800 text-gray-400"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                toggleStatus(index);
              }}
            >
              {navAid.status}
            </span>
          </div>
        </div>
      ))}
      
      <div className="mt-2 border-t border-green-500/30 pt-1">
        <div className="flex justify-between">
          <span>CRS1</span>
          <span className="text-white">{navAids[0].course}°</span>
        </div>
        <div className="flex justify-between">
          <span>CRS2</span>
          <span className="text-white">{navAids[1].course}°</span>
        </div>
      </div>
      
      {/* Reception quality indicators */}
      <div className="mt-2 pt-1">
        <div className="flex justify-between items-center">
          <span>VOR1 SIGNAL</span>
          <div className="w-16 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-green-500" style={{ width: "85%" }}></div>
          </div>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span>DME1 SIGNAL</span>
          <div className="w-16 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-green-500" style={{ width: "92%" }}></div>
          </div>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span>ILS SIGNAL</span>
          <div className="w-16 h-2 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-yellow-500" style={{ width: "60%" }}></div>
          </div>
        </div>
      </div>
      
      {/* Scratchpad */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-green-500/30 py-1 px-2 bg-black text-green-500">
        {scratchpad}
      </div>
    </div>
  );
};

export default RadNavScreen;
