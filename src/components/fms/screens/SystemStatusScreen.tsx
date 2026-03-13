
import React from "react";
import { ScreenProps } from "../FMSScreen";
import { 
  EngineDiagnostics, 
  AircraftSystems, 
  FuelSystemStatus, 
  StatusSummary,
  checkEngineWarnings,
  checkEngineCautions,
  EngineData
} from "./system-status";

const SystemStatusScreen: React.FC<ScreenProps> = ({ flightData, engineData, engineStatus = [true, true] }) => {
  // Default engine data if not provided
  const engines: EngineData = engineData || {
    n1Left: 0,
    n1Right: 0,
    egtLeft: 0,
    egtRight: 0,
    fuelFlowLeft: 0,
    fuelFlowRight: 0,
    oilPressureLeft: 0,
    oilPressureRight: 0,
    oilTempLeft: 0,
    oilTempRight: 0,
    vibrationLeft: 0,
    vibrationRight: 0
  };
  
  // Check if there are any cautions or warnings
  const engineWarnings = checkEngineWarnings(engines);
  const engineCautions = checkEngineCautions(engines, engineWarnings);
  
  return (
    <div className="h-full">
      <div className="grid grid-cols-2 text-center border-b border-green-500/30 pb-1">
        <div className="font-bold">SYSTEM STATUS</div>
        <div className="text-right">UTC {new Date().toISOString().substr(11, 5)}</div>
      </div>
      
      <EngineDiagnostics 
        engineData={engines}
        engineStatus={engineStatus}
      />
      
      <div className="mt-3 border-t border-green-500/30 pt-1">
        <div className="grid grid-cols-2 gap-1">
          <AircraftSystems />
          <FuelSystemStatus />
        </div>
      </div>
      
      <StatusSummary 
        hasWarnings={engineWarnings}
        hasCautions={engineCautions}
      />
    </div>
  );
};

export default SystemStatusScreen;
