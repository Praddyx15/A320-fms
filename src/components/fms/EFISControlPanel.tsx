
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PlusCircle, MinusCircle, Cloud, Wind, Navigation } from "lucide-react";

interface EFISControlPanelProps {
  className?: string;
  onSettingChange?: (setting: string, value: any) => void;
}

const EFISControlPanel: React.FC<EFISControlPanelProps> = ({ 
  className, 
  onSettingChange 
}) => {
  const [rangeValue, setRangeValue] = useState(40);
  const [displayMode, setDisplayMode] = useState("ARC");
  const [weatherDisplay, setWeatherDisplay] = useState(false);
  const [terrainDisplay, setTerrainDisplay] = useState(false);
  const [trafficDisplay, setTrafficDisplay] = useState(false);
  const [vorDisplay, setVorDisplay] = useState(true);
  const [ndbDisplay, setNdbDisplay] = useState(false);
  const [waypointDisplay, setWaypointDisplay] = useState(true);
  const [airportDisplay, setAirportDisplay] = useState(false);
  const [baroSetting, setBaroSetting] = useState(1013);
  const [nightMode, setNightMode] = useState(false);
  
  const handleRangeChange = (increment: number) => {
    // Standard range values for A320: 10, 20, 40, 80, 160, 320 nm
    const rangeOptions = [10, 20, 40, 80, 160, 320];
    const currentIndex = rangeOptions.indexOf(rangeValue);
    
    let newIndex = currentIndex + increment;
    if (newIndex < 0) newIndex = 0;
    if (newIndex >= rangeOptions.length) newIndex = rangeOptions.length - 1;
    
    const newRange = rangeOptions[newIndex];
    setRangeValue(newRange);
    
    if (onSettingChange) onSettingChange("RANGE", newRange);
  };
  
  const handleModeChange = (mode: string) => {
    setDisplayMode(mode);
    if (onSettingChange) onSettingChange("MODE", mode);
  };
  
  const toggleSetting = (
    setting: string, 
    currentValue: boolean, 
    setter: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    setter(!currentValue);
    if (onSettingChange) onSettingChange(setting, !currentValue);
  };
  
  const handleBaroChange = (increment: number) => {
    setBaroSetting(prev => {
      const newValue = prev + increment;
      if (onSettingChange) onSettingChange("BARO", newValue);
      return newValue;
    });
  };

  const DisplayKnob = ({
    value,
    label,
    onClick,
    isActive = true,
    activeColor = "bg-green-600"
  }: {
    value: string;
    label: string;
    onClick: () => void;
    isActive?: boolean;
    activeColor?: string;
  }) => (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs text-gray-400">{label}</span>
      <button
        className={cn(
          "w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all",
          isActive 
            ? `${activeColor} text-white border-gray-300` 
            : "bg-gray-800 text-gray-400 border-gray-600 hover:bg-gray-700"
        )}
        onClick={onClick}
      >
        <span className="text-sm font-semibold">{value}</span>
      </button>
    </div>
  );
  
  const ToggleSwitch = ({
    label,
    isActive,
    onClick,
    className
  }: {
    label: string;
    isActive: boolean;
    onClick: () => void;
    className?: string;
  }) => (
    <div className={cn("flex flex-col items-center", className)}>
      <span className="text-xs text-gray-400 mb-1">{label}</span>
      <button
        className={cn(
          "w-8 h-8 rounded-md flex items-center justify-center transition-all",
          isActive 
            ? "bg-blue-600 text-white" 
            : "bg-gray-800 text-gray-400 hover:bg-gray-700"
        )}
        onClick={onClick}
      >
        {isActive ? "ON" : "OFF"}
      </button>
    </div>
  );
  
  const RangeControl = () => (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs text-gray-400">RANGE</span>
      <div className="flex flex-col items-center">
        <button
          className="w-10 h-6 rounded-t-md bg-gray-700 hover:bg-gray-600 flex items-center justify-center"
          onClick={() => handleRangeChange(1)}
        >
          <PlusCircle className="w-4 h-4 text-white" />
        </button>
        
        <div className="w-14 h-8 bg-black border border-gray-600 flex items-center justify-center text-yellow-400 font-mono">
          {rangeValue}
        </div>
        
        <button
          className="w-10 h-6 rounded-b-md bg-gray-700 hover:bg-gray-600 flex items-center justify-center"
          onClick={() => handleRangeChange(-1)}
        >
          <MinusCircle className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
  
  const BaroControl = () => (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs text-gray-400">QNH</span>
      <div className="flex flex-col items-center">
        <button
          className="w-10 h-6 rounded-t-md bg-gray-700 hover:bg-gray-600 flex items-center justify-center"
          onClick={() => handleBaroChange(1)}
        >
          <PlusCircle className="w-4 h-4 text-white" />
        </button>
        
        <div className="w-16 h-8 bg-black border border-gray-600 flex items-center justify-center text-yellow-400 font-mono">
          {baroSetting}
        </div>
        
        <button
          className="w-10 h-6 rounded-b-md bg-gray-700 hover:bg-gray-600 flex items-center justify-center"
          onClick={() => handleBaroChange(-1)}
        >
          <MinusCircle className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );

  return (
    <div className={cn("bg-gray-900 border-2 border-gray-700 p-4 rounded-md", className)}>
      <div className="text-center mb-4 border-b border-gray-700 pb-2">
        <h3 className="text-sm font-semibold text-gray-300">EFIS CONTROL PANEL</h3>
        <p className="text-xs text-gray-500">A320neo CFM LEAP-1A</p>
      </div>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Left side controls */}
        <div className="space-y-4">
          <div className="flex justify-between">
            <RangeControl />
            <BaroControl />
          </div>
          
          <div className="flex justify-between mt-4">
            <DisplayKnob 
              value="ARC"
              label="MODE"
              isActive={displayMode === "ARC"}
              onClick={() => handleModeChange("ARC")}
            />
            
            <DisplayKnob 
              value="PLAN"
              label="MODE"
              isActive={displayMode === "PLAN"}
              onClick={() => handleModeChange("PLAN")}
            />
          </div>
          
          <div className="flex justify-between mt-2">
            <DisplayKnob 
              value="ROSE"
              label="MODE"
              isActive={displayMode === "ROSE"}
              onClick={() => handleModeChange("ROSE")}
            />
            
            <DisplayKnob 
              value="NAV"
              label="MODE"
              isActive={displayMode === "NAV"}
              onClick={() => handleModeChange("NAV")}
            />
          </div>
        </div>
        
        {/* Right side controls */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <ToggleSwitch 
              label="WX RADAR"
              isActive={weatherDisplay}
              onClick={() => toggleSetting("WEATHER", weatherDisplay, setWeatherDisplay)}
            />
            
            <ToggleSwitch 
              label="TERRAIN"
              isActive={terrainDisplay}
              onClick={() => toggleSetting("TERRAIN", terrainDisplay, setTerrainDisplay)}
            />
          </div>
          
          <div className="grid grid-cols-3 gap-2 mt-4">
            <ToggleSwitch 
              label="VOR"
              isActive={vorDisplay}
              onClick={() => toggleSetting("VOR", vorDisplay, setVorDisplay)}
            />
            
            <ToggleSwitch 
              label="NDB"
              isActive={ndbDisplay}
              onClick={() => toggleSetting("NDB", ndbDisplay, setNdbDisplay)}
            />
            
            <ToggleSwitch 
              label="WPT"
              isActive={waypointDisplay}
              onClick={() => toggleSetting("WPT", waypointDisplay, setWaypointDisplay)}
            />
          </div>
          
          <div className="grid grid-cols-3 gap-2 mt-2">
            <ToggleSwitch 
              label="ARPT"
              isActive={airportDisplay}
              onClick={() => toggleSetting("ARPT", airportDisplay, setAirportDisplay)}
            />
            
            <ToggleSwitch 
              label="TFC"
              isActive={trafficDisplay}
              onClick={() => toggleSetting("TFC", trafficDisplay, setTrafficDisplay)}
            />
            
            <ToggleSwitch 
              label="NIGHT"
              isActive={nightMode}
              onClick={() => toggleSetting("NIGHT", nightMode, setNightMode)}
            />
          </div>
        </div>
      </div>
      
      <div className="mt-4 flex justify-between border-t border-gray-700 pt-2">
        <div className="flex items-center gap-1">
          <Cloud className="w-4 h-4 text-blue-400" />
          <span className="text-xs text-gray-300">
            {weatherDisplay ? "WEATHER RADAR ACTIVE" : "WX RADAR OFF"}
          </span>
        </div>
        
        <div className="flex items-center gap-1">
          <Navigation className="w-4 h-4 text-green-400" />
          <span className="text-xs text-gray-300">
            DISPLAY: {displayMode}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EFISControlPanel;
