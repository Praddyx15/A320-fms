
import React from "react";

interface FuelSystemStatusProps {
  fuelSystem?: {
    pump1: "ON" | "OFF" | "FAIL";
    pump2: "ON" | "OFF" | "FAIL";
    crossFeed: "OPEN" | "CLOSED";
    centerTank: "IN USE" | "NOT USED";
  };
}

const FuelSystemStatus: React.FC<FuelSystemStatusProps> = ({ 
  fuelSystem = {
    pump1: "ON",
    pump2: "ON",
    crossFeed: "CLOSED",
    centerTank: "NOT USED"
  }
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "FAIL": return "text-red-400";
      case "OFF": return "text-amber-400";
      case "ON": return "text-green-400";
      case "OPEN": return "text-green-400";
      case "CLOSED": return "text-amber-400";
      case "IN USE": return "text-green-400";
      default: return "text-gray-400";
    }
  };

  return (
    <div>
      <div className="text-center bg-gray-800 py-1 mb-1">
        <span className="text-cyan-400">FUEL SYSTEM</span>
      </div>
      
      <div className="grid grid-cols-2 gap-1 text-xs">
        <div className="text-gray-400">PUMP 1</div>
        <div className={getStatusColor(fuelSystem.pump1)}>
          {fuelSystem.pump1}
        </div>
        
        <div className="text-gray-400">PUMP 2</div>
        <div className={getStatusColor(fuelSystem.pump2)}>
          {fuelSystem.pump2}
        </div>
        
        <div className="text-gray-400">X-FEED</div>
        <div className={getStatusColor(fuelSystem.crossFeed)}>
          {fuelSystem.crossFeed}
        </div>
        
        <div className="text-gray-400">CTR TANK</div>
        <div className={getStatusColor(fuelSystem.centerTank)}>
          {fuelSystem.centerTank}
        </div>
      </div>
    </div>
  );
};

export default FuelSystemStatus;
