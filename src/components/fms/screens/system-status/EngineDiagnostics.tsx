
import React from "react";

interface EngineLimits {
  normal: number;
  caution: number;
  warning: number;
}

export interface EngineData {
  n1Left: number;
  n1Right: number;
  egtLeft: number;
  egtRight: number;
  fuelFlowLeft: number;
  fuelFlowRight: number;
  oilPressureLeft: number;
  oilPressureRight: number;
  oilTempLeft: number;
  oilTempRight: number;
  vibrationLeft: number;
  vibrationRight: number;
}

interface EngineDiagnosticsProps {
  engineData: EngineData;
  engineStatus?: boolean[];
}

// Get parameter status based on value and limits
export const getParameterStatus = (value: number, limits: EngineLimits) => {
  if (value >= limits.warning) return "RED";
  if (value >= limits.caution) return "AMBER";
  if (value >= limits.normal) return "GREEN";
  return "NORMAL";
};

// Check if there are any warnings
export const checkEngineWarnings = (engines: EngineData): boolean => {
  return [
    getParameterStatus(engines.n1Left, { normal: 80, caution: 95, warning: 105 }) === "RED",
    getParameterStatus(engines.n1Right, { normal: 80, caution: 95, warning: 105 }) === "RED",
    getParameterStatus(engines.egtLeft, { normal: 500, caution: 750, warning: 850 }) === "RED",
    getParameterStatus(engines.egtRight, { normal: 500, caution: 750, warning: 850 }) === "RED",
    getParameterStatus(engines.oilPressureLeft, { normal: 15, caution: 5, warning: 2 }) === "RED",
    getParameterStatus(engines.oilPressureRight, { normal: 15, caution: 5, warning: 2 }) === "RED",
    getParameterStatus(engines.oilTempLeft, { normal: 60, caution: 100, warning: 120 }) === "RED",
    getParameterStatus(engines.oilTempRight, { normal: 60, caution: 100, warning: 120 }) === "RED",
    getParameterStatus(engines.vibrationLeft, { normal: 0.5, caution: 1.0, warning: 1.5 }) === "RED",
    getParameterStatus(engines.vibrationRight, { normal: 0.5, caution: 1.0, warning: 1.5 }) === "RED"
  ].some(Boolean);
};

// Check if there are any cautions (but no warnings)
export const checkEngineCautions = (engines: EngineData, hasWarnings: boolean): boolean => {
  if (hasWarnings) return false;
  
  return [
    getParameterStatus(engines.n1Left, { normal: 80, caution: 95, warning: 105 }) === "AMBER",
    getParameterStatus(engines.n1Right, { normal: 80, caution: 95, warning: 105 }) === "AMBER",
    getParameterStatus(engines.egtLeft, { normal: 500, caution: 750, warning: 850 }) === "AMBER",
    getParameterStatus(engines.egtRight, { normal: 500, caution: 750, warning: 850 }) === "AMBER",
    getParameterStatus(engines.oilPressureLeft, { normal: 15, caution: 5, warning: 2 }) === "AMBER",
    getParameterStatus(engines.oilPressureRight, { normal: 15, caution: 5, warning: 2 }) === "AMBER",
    getParameterStatus(engines.oilTempLeft, { normal: 60, caution: 100, warning: 120 }) === "AMBER",
    getParameterStatus(engines.oilTempRight, { normal: 60, caution: 100, warning: 120 }) === "AMBER",
    getParameterStatus(engines.vibrationLeft, { normal: 0.5, caution: 1.0, warning: 1.5 }) === "AMBER",
    getParameterStatus(engines.vibrationRight, { normal: 0.5, caution: 1.0, warning: 1.5 }) === "AMBER"
  ].some(Boolean);
};

// Engine parameter display component
const EngineParameter: React.FC<{
  label: string;
  leftValue: number;
  rightValue: number;
  unit?: string;
  limits: EngineLimits;
  engineStatus?: boolean[];
}> = ({ label, leftValue, rightValue, unit = "", limits, engineStatus = [true, true] }) => {
  const leftStatus = getParameterStatus(leftValue, limits);
  const rightStatus = getParameterStatus(rightValue, limits);

  return (
    <>
      <div>
        <span>{label}</span>
      </div>
      <div>
        <span className={`text-${
          leftStatus === "RED" ? "red" : 
          leftStatus === "AMBER" ? "amber" : "white"
        }-400`}>
          {!engineStatus[0] ? "XX" : leftValue.toFixed(label === "N1" || label === "OIL PRESS" ? 1 : 0)}
          {unit}
        </span>
      </div>
      <div>
        <span className={`text-${
          rightStatus === "RED" ? "red" : 
          rightStatus === "AMBER" ? "amber" : "white"
        }-400`}>
          {!engineStatus[1] ? "XX" : rightValue.toFixed(label === "N1" || label === "OIL PRESS" ? 1 : 0)}
          {unit}
        </span>
      </div>
    </>
  );
};

const EngineDiagnostics: React.FC<EngineDiagnosticsProps> = ({ 
  engineData, 
  engineStatus = [true, true] 
}) => {
  return (
    <div className="grid grid-cols-3 gap-1 mt-2">
      <div className="col-span-3 text-center bg-gray-800 py-1 mb-1">
        <span className="text-cyan-400">ENGINE PARAMETERS</span>
      </div>
      
      <div className="text-center">
        <span className="text-xs text-gray-400">PARAMETER</span>
      </div>
      <div className="text-center">
        <span className="text-xs text-gray-400">ENG 1</span>
      </div>
      <div className="text-center">
        <span className="text-xs text-gray-400">ENG 2</span>
      </div>
      
      <EngineParameter 
        label="N1"
        leftValue={engineData.n1Left}
        rightValue={engineData.n1Right}
        unit="%"
        limits={{ normal: 80, caution: 95, warning: 105 }}
        engineStatus={engineStatus}
      />
      
      <EngineParameter 
        label="EGT"
        leftValue={engineData.egtLeft}
        rightValue={engineData.egtRight}
        unit="°C"
        limits={{ normal: 500, caution: 750, warning: 850 }}
        engineStatus={engineStatus}
      />
      
      <EngineParameter 
        label="OIL PRESS"
        leftValue={engineData.oilPressureLeft}
        rightValue={engineData.oilPressureRight}
        unit=" PSI"
        limits={{ normal: 15, caution: 5, warning: 2 }}
        engineStatus={engineStatus}
      />
      
      <EngineParameter 
        label="OIL TEMP"
        leftValue={engineData.oilTempLeft}
        rightValue={engineData.oilTempRight}
        unit="°C"
        limits={{ normal: 60, caution: 100, warning: 120 }}
        engineStatus={engineStatus}
      />
    </div>
  );
};

export default EngineDiagnostics;
