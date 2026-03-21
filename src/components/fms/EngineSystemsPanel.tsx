
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { 
  Gauge, AlertTriangle, Thermometer, Droplet, 
  Wind, Fuel, Power, ArrowDown
} from "lucide-react";
import { FlightData } from "./FlightSetupForm";

interface EngineSystemsPanelProps {
  className?: string;
  engineData?: {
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
    n2Left: number;
    n2Right: number;
    vibrationLeft: number;
    vibrationRight: number;
  };
  flightData?: FlightData | null;
  engineStartStatus?: boolean[];
  engineFailure?: boolean[];
  onEngineFailureToggle?: (engine: number) => void;
}

const EngineSystemsPanel: React.FC<EngineSystemsPanelProps> = ({ 
  className,
  engineData: propEngineData,
  flightData,
  engineStartStatus = [false, false],
  engineFailure = [false, false],
  onEngineFailureToggle
}) => {
  // Default engine data if not provided
  const [engineData, setEngineData] = useState({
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
    n2Left: 0,
    n2Right: 0,
    vibrationLeft: 0,
    vibrationRight: 0
  });

  useEffect(() => {
    if (propEngineData) {
      setEngineData(propEngineData);
      return;
    }

    // Simulation of engine data when not provided externally
    const interval = setInterval(() => {
      if (engineStartStatus[0] || engineStartStatus[1]) {
        setEngineData(prev => {
          const newData = { ...prev };
          
          // Only update running engines
          if (engineStartStatus[0] && !engineFailure[0]) {
            newData.n1Left = calculateN1(prev.n1Left);
            newData.egtLeft = calculateEGT(newData.n1Left);
            newData.fuelFlowLeft = calculateFuelFlow(newData.n1Left);
            newData.oilPressureLeft = calculateOilPressure(newData.n1Left);
            newData.oilTempLeft = Math.min(110, prev.oilTempLeft + (Math.random() * 0.2));
            newData.n2Left = newData.n1Left * 1.28;
            newData.vibrationLeft = Math.random() * 0.5;
          } else if (engineFailure[0]) {
            // Engine failure simulation
            newData.n1Left = Math.max(0, prev.n1Left - (Math.random() * 2 + 1));
            newData.egtLeft = engineFailure[0] ? Math.min(1000, prev.egtLeft + Math.random() * 15) : calculateEGT(newData.n1Left);
            newData.fuelFlowLeft = Math.max(0, prev.fuelFlowLeft - (Math.random() * 50));
            newData.oilPressureLeft = Math.max(0, prev.oilPressureLeft - (Math.random() * 2));
            newData.vibrationLeft = Math.min(1.5, prev.vibrationLeft + (Math.random() * 0.1));
          } else {
            // Engine shutdown
            newData.n1Left = Math.max(0, prev.n1Left - 0.5);
            newData.egtLeft = Math.max(20, prev.egtLeft - 2);
            newData.fuelFlowLeft = Math.max(0, prev.fuelFlowLeft - 10);
            newData.oilPressureLeft = Math.max(0, prev.oilPressureLeft - 0.5);
            newData.oilTempLeft = Math.max(20, prev.oilTempLeft - 0.2);
            newData.n2Left = Math.max(0, prev.n2Left - 0.7);
            newData.vibrationLeft = Math.max(0, prev.vibrationLeft - 0.05);
          }
          
          // Engine 2
          if (engineStartStatus[1] && !engineFailure[1]) {
            newData.n1Right = calculateN1(prev.n1Right);
            newData.egtRight = calculateEGT(newData.n1Right);
            newData.fuelFlowRight = calculateFuelFlow(newData.n1Right);
            newData.oilPressureRight = calculateOilPressure(newData.n1Right);
            newData.oilTempRight = Math.min(110, prev.oilTempRight + (Math.random() * 0.2));
            newData.n2Right = newData.n1Right * 1.29;
            newData.vibrationRight = Math.random() * 0.5;
          } else if (engineFailure[1]) {
            // Engine failure simulation
            newData.n1Right = Math.max(0, prev.n1Right - (Math.random() * 2 + 1));
            newData.egtRight = engineFailure[1] ? Math.min(1000, prev.egtRight + Math.random() * 15) : calculateEGT(newData.n1Right);
            newData.fuelFlowRight = Math.max(0, prev.fuelFlowRight - (Math.random() * 50));
            newData.oilPressureRight = Math.max(0, prev.oilPressureRight - (Math.random() * 2));
            newData.vibrationRight = Math.min(1.5, prev.vibrationRight + (Math.random() * 0.1));
          } else {
            // Engine shutdown
            newData.n1Right = Math.max(0, prev.n1Right - 0.5);
            newData.egtRight = Math.max(20, prev.egtRight - 2);
            newData.fuelFlowRight = Math.max(0, prev.fuelFlowRight - 10);
            newData.oilPressureRight = Math.max(0, prev.oilPressureRight - 0.5);
            newData.oilTempRight = Math.max(20, prev.oilTempRight - 0.2);
            newData.n2Right = Math.max(0, prev.n2Right - 0.7);
            newData.vibrationRight = Math.max(0, prev.vibrationRight - 0.05);
          }
          
          return newData;
        });
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [propEngineData, engineStartStatus, engineFailure]);
  
  // Helper functions for engine parameter calculations
  const calculateN1 = (current: number) => {
    const target = Math.random() * 10 + 85; // Random target between 85-95%
    return current + ((target - current) * 0.1);
  };
  
  const calculateEGT = (n1: number) => {
    // EGT calculation based on N1
    return 300 + (n1 * 3.5) + (Math.random() * 20 - 10);
  };
  
  const calculateFuelFlow = (n1: number) => {
    // Fuel flow in kg/h based on N1
    return (n1 * 30) + (Math.random() * 50 - 25);
  };
  
  const calculateOilPressure = (n1: number) => {
    // Oil pressure calculation
    return Math.max(0, Math.min(100, (n1 * 0.3) + (Math.random() * 4 - 2)));
  };
  
  const getParameterColor = (value: number, limits: { normal: number, caution: number, warning: number }) => {
    if (value >= limits.warning) return "text-red-500";
    if (value >= limits.caution) return "text-amber-400";
    if (value >= limits.normal) return "text-green-400";
    return "text-white";
  };

  return (
    <div className={cn("bg-gray-900 border-2 border-gray-700 p-4 rounded-md", className)}>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-white text-sm font-semibold">
          <Gauge className="w-4 h-4 inline mr-2" />
          Engine Systems Monitor
        </h3>
        
        <div className="flex gap-4">
          {engineFailure.map((failed, index) => (
            <div 
              key={`engine-${index+1}`}
              className="flex items-center"
            >
              <span className={cn(
                "text-xs mr-2",
                failed ? "text-red-500" : engineStartStatus[index] ? "text-green-400" : "text-gray-400"
              )}>
                ENG {index+1}
              </span>
              
              {failed && <AlertTriangle className="w-4 h-4 text-red-500" />}
              
              {onEngineFailureToggle && (
                <button 
                  onClick={() => onEngineFailureToggle(index)} 
                  className="text-xs ml-1 px-1 py-0.5 bg-gray-800 rounded border border-gray-700 hover:bg-gray-700"
                >
                  {failed ? "Reset" : "Fail"}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Left Engine */}
        <div className="space-y-3 border-r border-gray-700 pr-4">
          <div className="text-center text-white text-sm mb-2 bg-gray-800 py-1 rounded">
            ENGINE 1 (LEFT)
          </div>
          
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">N1</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.n1Left, { normal: 80, caution: 95, warning: 105 })
                )}>
                  {engineData.n1Left.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5 mt-1">
                <div 
                  className={cn(
                    "h-1.5 rounded-full", 
                    engineData.n1Left > 105 ? "bg-red-500" : 
                    engineData.n1Left > 95 ? "bg-amber-400" : "bg-green-500"
                  )}
                  style={{ width: `${Math.min(100, engineData.n1Left)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">EGT</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.egtLeft, { normal: 500, caution: 750, warning: 850 })
                )}>
                  {engineData.egtLeft.toFixed(0)}°C
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5 mt-1">
                <div 
                  className={cn(
                    "h-1.5 rounded-full", 
                    engineData.egtLeft > 850 ? "bg-red-500" : 
                    engineData.egtLeft > 750 ? "bg-amber-400" : "bg-green-500"
                  )}
                  style={{ width: `${Math.min(100, (engineData.egtLeft / 1000) * 100)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">FF</span>
                <span className="text-sm font-mono text-white">
                  {engineData.fuelFlowLeft.toFixed(0)} KG/H
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">N2</span>
                <span className="text-sm font-mono text-white">
                  {engineData.n2Left.toFixed(1)}%
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">OIL PRESS</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.oilPressureLeft, { normal: 15, caution: 5, warning: 2 })
                )}>
                  {engineData.oilPressureLeft.toFixed(1)} PSI
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">OIL TEMP</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.oilTempLeft, { normal: 60, caution: 100, warning: 120 })
                )}>
                  {engineData.oilTempLeft.toFixed(0)}°C
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">VIB</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.vibrationLeft, { normal: 0.5, caution: 1.0, warning: 1.5 })
                )}>
                  {engineData.vibrationLeft.toFixed(1)}
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">STATUS</span>
                <span className={cn(
                  "text-xs font-mono",
                  engineFailure[0] ? "text-red-500" : 
                  engineStartStatus[0] ? "text-green-400" : "text-gray-400"
                )}>
                  {engineFailure[0] ? "FAIL" : 
                   engineStartStatus[0] ? "RUNNING" : "OFF"}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Engine */}
        <div className="space-y-3">
          <div className="text-center text-white text-sm mb-2 bg-gray-800 py-1 rounded">
            ENGINE 2 (RIGHT)
          </div>
          
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">N1</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.n1Right, { normal: 80, caution: 95, warning: 105 })
                )}>
                  {engineData.n1Right.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5 mt-1">
                <div 
                  className={cn(
                    "h-1.5 rounded-full", 
                    engineData.n1Right > 105 ? "bg-red-500" : 
                    engineData.n1Right > 95 ? "bg-amber-400" : "bg-green-500"
                  )}
                  style={{ width: `${Math.min(100, engineData.n1Right)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">EGT</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.egtRight, { normal: 500, caution: 750, warning: 850 })
                )}>
                  {engineData.egtRight.toFixed(0)}°C
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5 mt-1">
                <div 
                  className={cn(
                    "h-1.5 rounded-full", 
                    engineData.egtRight > 850 ? "bg-red-500" : 
                    engineData.egtRight > 750 ? "bg-amber-400" : "bg-green-500"
                  )}
                  style={{ width: `${Math.min(100, (engineData.egtRight / 1000) * 100)}%` }}
                ></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">FF</span>
                <span className="text-sm font-mono text-white">
                  {engineData.fuelFlowRight.toFixed(0)} KG/H
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">N2</span>
                <span className="text-sm font-mono text-white">
                  {engineData.n2Right.toFixed(1)}%
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">OIL PRESS</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.oilPressureRight, { normal: 15, caution: 5, warning: 2 })
                )}>
                  {engineData.oilPressureRight.toFixed(1)} PSI
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">OIL TEMP</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.oilTempRight, { normal: 60, caution: 100, warning: 120 })
                )}>
                  {engineData.oilTempRight.toFixed(0)}°C
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">VIB</span>
                <span className={cn(
                  "text-sm font-mono",
                  getParameterColor(engineData.vibrationRight, { normal: 0.5, caution: 1.0, warning: 1.5 })
                )}>
                  {engineData.vibrationRight.toFixed(1)}
                </span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">STATUS</span>
                <span className={cn(
                  "text-xs font-mono",
                  engineFailure[1] ? "text-red-500" : 
                  engineStartStatus[1] ? "text-green-400" : "text-gray-400"
                )}>
                  {engineFailure[1] ? "FAIL" : 
                   engineStartStatus[1] ? "RUNNING" : "OFF"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Warnings section */}
      <div className="mt-4 border-t border-gray-700 pt-3">
        <div className={cn(
          "text-center text-sm py-1 rounded",
          engineFailure.some(f => f) ? "bg-red-900/50 text-red-300" : "bg-gray-800 text-gray-400"
        )}>
          {engineFailure.some(f => f) ? (
            <div className="flex items-center justify-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>
                {engineFailure[0] && engineFailure[1] 
                  ? "DUAL ENGINE FAILURE" 
                  : engineFailure[0] 
                    ? "ENGINE 1 FAILURE" 
                    : "ENGINE 2 FAILURE"}
              </span>
              <AlertTriangle className="w-4 h-4" />
            </div>
          ) : (
            <span>NO ACTIVE WARNINGS</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default EngineSystemsPanel;
