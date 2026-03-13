
import React from "react";

interface SystemStatusProps {
  systems?: {
    hydraulic: "NORMAL" | "CAUTION" | "WARNING";
    electrical: "NORMAL" | "CAUTION" | "WARNING";
    airCond: "NORMAL" | "CAUTION" | "WARNING";
    pressurization: "NORMAL" | "CAUTION" | "WARNING";
  };
}

const AircraftSystems: React.FC<SystemStatusProps> = ({ 
  systems = {
    hydraulic: "NORMAL",
    electrical: "NORMAL",
    airCond: "NORMAL",
    pressurization: "NORMAL"
  }
}) => {
  const getStatusColor = (status: "NORMAL" | "CAUTION" | "WARNING") => {
    switch (status) {
      case "WARNING": return "text-red-400";
      case "CAUTION": return "text-amber-400";
      case "NORMAL": return "text-green-400";
    }
  };

  return (
    <div>
      <div className="text-center bg-gray-800 py-1 mb-1">
        <span className="text-cyan-400">AIRCRAFT SYSTEMS</span>
      </div>
      
      <div className="grid grid-cols-2 gap-1 text-xs">
        <div className="text-gray-400">HYDRAULIC</div>
        <div className={getStatusColor(systems.hydraulic)}>
          {systems.hydraulic}
        </div>
        
        <div className="text-gray-400">ELECTRICAL</div>
        <div className={getStatusColor(systems.electrical)}>
          {systems.electrical}
        </div>
        
        <div className="text-gray-400">AIR COND</div>
        <div className={getStatusColor(systems.airCond)}>
          {systems.airCond}
        </div>
        
        <div className="text-gray-400">PRESSURIZATION</div>
        <div className={getStatusColor(systems.pressurization)}>
          {systems.pressurization}
        </div>
      </div>
    </div>
  );
};

export default AircraftSystems;
