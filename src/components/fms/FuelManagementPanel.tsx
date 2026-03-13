
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { 
  Fuel, AlertTriangle, BarChart3, Droplet, 
  Clock, ArrowRightLeft, Gauge
} from "lucide-react";
import { FlightData } from "./FlightSetupForm";

interface FuelManagementPanelProps {
  className?: string;
  flightData?: FlightData | null;
  engineRunning?: boolean[];
  engineThrust?: number[];
  flightPhase?: string;
}

const FuelManagementPanel: React.FC<FuelManagementPanelProps> = ({ 
  className,
  flightData,
  engineRunning = [false, false],
  engineThrust = [0, 0],
  flightPhase = "cruise"
}) => {
  // Default values if flight data not provided
  const defaultFuelTotal = flightData?.fuelPlanned ? Number(flightData.fuelPlanned) : 12000;
  const defaultReserve = flightData?.fuelReserve ? Number(flightData.fuelReserve) : 2000;
  
  // State for fuel management
  const [fuelState, setFuelState] = useState({
    totalRemaining: defaultFuelTotal,
    leftTank: defaultFuelTotal / 2,
    rightTank: defaultFuelTotal / 2,
    centerTank: 0,
    fuelUsedTotal: 0,
    fuelUsedLeft: 0,
    fuelUsedRight: 0,
    fuelFlow: [0, 0],
    fuelImbalance: 0,
    crossFeedActive: false,
    estimatedFuelAtDestination: defaultFuelTotal * 0.3,
    timeToEmpty: 540, // minutes
    fuelCriticalWarning: false
  });
  
  const [fuelHistory, setFuelHistory] = useState<{time: number, value: number}[]>([
    { time: 0, value: defaultFuelTotal }
  ]);

  // Update fuel state based on engine thrust and running status
  useEffect(() => {
    if (!engineRunning[0] && !engineRunning[1]) return;
    
    const interval = setInterval(() => {
      setFuelState(prev => {
        // Calculate fuel consumption based on engine thrust
        const fuelFlowLeft = engineRunning[0] ? (engineThrust[0] * 0.3) + 5 : 0; // kg/minute
        const fuelFlowRight = engineRunning[1] ? (engineThrust[1] * 0.3) + 5 : 0; // kg/minute
        
        // Add some randomness
        const actualFlowLeft = fuelFlowLeft * (1 + (Math.random() * 0.05 - 0.025));
        const actualFlowRight = fuelFlowRight * (1 + (Math.random() * 0.05 - 0.025));
        
        // Calculate fuel reduction
        const fuelUsedLeftThisInterval = actualFlowLeft / 60; // per second
        const fuelUsedRightThisInterval = actualFlowRight / 60; // per second
        
        // Determine which tanks to draw fuel from
        const newLeftTank = prev.leftTank - fuelUsedLeftThisInterval;
        const newRightTank = prev.rightTank - fuelUsedRightThisInterval;
        
        // Update total fuel
        const newTotalRemaining = prev.totalRemaining - (fuelUsedLeftThisInterval + fuelUsedRightThisInterval);
        
        // Calculate fuel imbalance
        const newImbalance = Math.abs(newLeftTank - newRightTank);
        
        // Estimated time to empty (minutes)
        const avgFuelFlow = (actualFlowLeft + actualFlowRight) / 2;
        const timeToEmpty = avgFuelFlow > 0 
          ? newTotalRemaining / avgFuelFlow 
          : prev.timeToEmpty;
        
        // Check if fuel is critical (below reserve + 10%)
        const reserveBuffer = defaultReserve * 1.1;
        const fuelCriticalWarning = newTotalRemaining < reserveBuffer;
        
        // Estimated fuel at destination based on distance remaining
        // This is a simplification - would need flight plan data for accuracy
        const estimatedFuelAtDestination = Math.max(0, newTotalRemaining - 
          (flightPhase === "cruise" ? newTotalRemaining * 0.7 : newTotalRemaining * 0.3));
        
        return {
          totalRemaining: newTotalRemaining,
          leftTank: newLeftTank,
          rightTank: newRightTank,
          centerTank: prev.centerTank,
          fuelUsedTotal: prev.fuelUsedTotal + fuelUsedLeftThisInterval + fuelUsedRightThisInterval,
          fuelUsedLeft: prev.fuelUsedLeft + fuelUsedLeftThisInterval,
          fuelUsedRight: prev.fuelUsedRight + fuelUsedRightThisInterval,
          fuelFlow: [actualFlowLeft * 60, actualFlowRight * 60], // convert back to kg/h for display
          fuelImbalance: newImbalance,
          crossFeedActive: prev.crossFeedActive,
          estimatedFuelAtDestination,
          timeToEmpty,
          fuelCriticalWarning
        };
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [engineRunning, engineThrust, defaultReserve, flightPhase]);
  
  // Update fuel history for graph
  useEffect(() => {
    const interval = setInterval(() => {
      setFuelHistory(prev => {
        const newHistory = [...prev];
        if (newHistory.length > 60) {
          newHistory.shift(); // Remove oldest entry if more than 60 points
        }
        newHistory.push({ 
          time: prev.length > 0 ? prev[prev.length - 1].time + 1 : 0, 
          value: fuelState.totalRemaining 
        });
        return newHistory;
      });
    }, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, [fuelState.totalRemaining]);
  
  // Toggle crossfeed
  const toggleCrossfeed = () => {
    setFuelState(prev => ({
      ...prev,
      crossFeedActive: !prev.crossFeedActive
    }));
  };
  
  return (
    <div className={cn("bg-gray-900 border-2 border-gray-700 p-4 rounded-md", className)}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white text-sm font-semibold">
          <Fuel className="w-4 h-4 inline mr-2" />
          Fuel Management System
        </h3>
        
        {fuelState.fuelCriticalWarning && (
          <div className="flex items-center text-red-500 text-xs">
            <AlertTriangle className="w-4 h-4 mr-1" />
            FUEL BELOW MINIMUM RESERVE
          </div>
        )}
      </div>
      
      {/* Main fuel quantity display */}
      <div className="flex justify-between items-center mb-4">
        <div className="text-center">
          <div className="text-xs text-gray-400">LEFT TANK</div>
          <div className="text-xl font-mono text-white">
            {Math.round(fuelState.leftTank)}
          </div>
          <div className="text-[10px] text-gray-500">KG</div>
        </div>
        
        <div className="text-center border-x border-gray-700 px-6">
          <div className="text-xs text-gray-400">TOTAL FUEL</div>
          <div className={cn(
            "text-2xl font-mono",
            fuelState.fuelCriticalWarning ? "text-red-500" : 
            fuelState.totalRemaining < defaultReserve * 1.5 ? "text-amber-400" : "text-green-400"
          )}>
            {Math.round(fuelState.totalRemaining)}
          </div>
          <div className="text-[10px] text-gray-500">KG REMAINING</div>
        </div>
        
        <div className="text-center">
          <div className="text-xs text-gray-400">RIGHT TANK</div>
          <div className="text-xl font-mono text-white">
            {Math.round(fuelState.rightTank)}
          </div>
          <div className="text-[10px] text-gray-500">KG</div>
        </div>
      </div>
      
      {/* Tank visualization */}
      <div className="w-full h-6 bg-gray-800 rounded-md mb-3 flex relative">
        <div 
          className="h-full bg-blue-600 rounded-l-md"
          style={{ width: `${(fuelState.leftTank / defaultFuelTotal) * 100}%` }}
        ></div>
        <div 
          className="h-full bg-blue-600 rounded-r-md ml-auto"
          style={{ width: `${(fuelState.rightTank / defaultFuelTotal) * 100}%` }}
        ></div>
        
        {/* Center marker */}
        <div className="absolute left-1/2 h-full w-0.5 bg-gray-600 transform -translate-x-1/2"></div>
        
        {/* Cross-feed indicator */}
        {fuelState.crossFeedActive && (
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-[8px] px-1 rounded">
            X-FEED
          </div>
        )}
      </div>
      
      {/* Fuel metrics */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">USED TOTAL</span>
            <span className="text-white font-mono">{Math.round(fuelState.fuelUsedTotal)} KG</span>
          </div>
          
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">IMBALANCE</span>
            <span className={cn(
              "font-mono",
              fuelState.fuelImbalance > 500 ? "text-amber-400" : "text-white"
            )}>
              {Math.round(fuelState.fuelImbalance)} KG
            </span>
          </div>
          
          <button
            onClick={toggleCrossfeed}
            className={cn(
              "w-full text-[10px] mt-1 px-2 py-1 rounded border",
              fuelState.crossFeedActive 
                ? "bg-amber-900/30 text-amber-300 border-amber-600" 
                : "bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700"
            )}
          >
            <ArrowRightLeft className="w-3 h-3 inline mr-1" />
            {fuelState.crossFeedActive ? "XFEED ON" : "XFEED OFF"}
          </button>
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">FLOW ENG 1</span>
            <span className="text-white font-mono">{Math.round(fuelState.fuelFlow[0])} KG/H</span>
          </div>
          
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">FLOW ENG 2</span>
            <span className="text-white font-mono">{Math.round(fuelState.fuelFlow[1])} KG/H</span>
          </div>
          
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">AVG FLOW</span>
            <span className="text-white font-mono">
              {Math.round((fuelState.fuelFlow[0] + fuelState.fuelFlow[1]) / 2)} KG/H
            </span>
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">EST AT DEST</span>
            <span className={cn(
              "font-mono",
              fuelState.estimatedFuelAtDestination < defaultReserve 
                ? "text-red-500" 
                : "text-white"
            )}>
              {Math.round(fuelState.estimatedFuelAtDestination)} KG
            </span>
          </div>
          
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">MIN RESERVE</span>
            <span className="text-white font-mono">{defaultReserve} KG</span>
          </div>
          
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-400">ENDURANCE</span>
            <span className={cn(
              "font-mono",
              fuelState.timeToEmpty < 60 ? "text-red-500" : 
              fuelState.timeToEmpty < 120 ? "text-amber-400" : "text-white"
            )}>
              {Math.floor(fuelState.timeToEmpty / 60)}H{Math.round(fuelState.timeToEmpty % 60).toString().padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
      
      {/* Fuel trend graph */}
      <div className="border-t border-gray-700 pt-3">
        <div className="flex justify-between items-center mb-1">
          <div className="text-xs text-gray-400">
            <BarChart3 className="w-3 h-3 inline mr-1" />
            Fuel Trend
          </div>
          <div className="text-xs text-gray-400">
            Last Hour
          </div>
        </div>
        
        <div className="h-16 w-full bg-gray-800 rounded-sm relative">
          {/* Simple line graph */}
          <svg className="w-full h-full" viewBox="0 0 60 100" preserveAspectRatio="none">
            <polyline
              points={fuelHistory.map((point, index) => 
                `${index * (60 / Math.max(1, fuelHistory.length - 1))},${100 - ((point.value / defaultFuelTotal) * 100)}`
              ).join(' ')}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
            />
          </svg>
          
          {/* Reserve fuel line */}
          <div 
            className="absolute w-full border-t border-dashed border-red-500"
            style={{ 
              bottom: `${(defaultReserve / defaultFuelTotal) * 100}%`,
            }}
          >
            <span className="absolute right-0 -top-3 text-[8px] text-red-400 bg-gray-900 px-1">MIN</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FuelManagementPanel;
