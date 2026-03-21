import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useFMSStore } from "@/state/store";
import { PlusCircle, MinusCircle } from "lucide-react";
import { toast } from "sonner";

interface EFISControlProps {
  className?: string;
}

const EFISControl: React.FC<EFISControlProps> = ({ className }) => {
  const { efisSettings, setEfisSettings } = useFMSStore();
  
  const {
    range = 80,
    mode = "ARC",
    weatherOverlay = false,
    terrainOverlay = false,
    trafficOverlay = false,
    vorOverlay = true,
    ndbOverlay = false,
    waypointOverlay = true,
    qnh = 1013,
    wxrGain = 50,
    wxrTilt = 0,
  } = efisSettings;

  const rangeOptions = [10, 20, 40, 80, 160, 320];

  const handleRangeChange = (newRange: number) => {
    setEfisSettings({ range: newRange });
    toast.success(`Range set to ${newRange} NM`);
  };

  const handleModeChange = (newMode: 'ROSE' | 'ARC' | 'NAV' | 'PLAN' | 'ILS') => {
    setEfisSettings({ mode: newMode });
    toast.success(`Display mode: ${newMode}`);
  };

  const handleToggle = (setting: string, value: boolean) => {
    setEfisSettings({ [setting]: value });
    toast.info(`${setting}: ${value ? 'ON' : 'OFF'}`);
  };

  const handleQNHChange = (delta: number) => {
    const newQNH = qnh + delta;
    if (newQNH >= 950 && newQNH <= 1050) {
      setEfisSettings({ qnh: newQNH });
    }
  };

  const handleGainChange = (delta: number) => {
    const newGain = Math.max(0, Math.min(100, wxrGain + delta));
    setEfisSettings({ wxrGain: newGain });
    toast.info(`WXR Gain: ${newGain}`);
  };

  const handleTiltChange = (delta: number) => {
    const newTilt = Math.max(-15, Math.min(15, wxrTilt + delta));
    setEfisSettings({ wxrTilt: newTilt });
    toast.info(`WXR Tilt: ${newTilt > 0 ? '+' : ''}${newTilt}°`);
  };

  const ModeButton = ({ value, label }: { value: 'ROSE' | 'ARC' | 'NAV' | 'PLAN' | 'ILS'; label: string }) => (
    <button
      onClick={() => handleModeChange(value)}
      className={cn(
        "w-16 h-16 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all",
        mode === value
          ? "bg-display-green text-black border-gray-300"
          : "bg-cockpit-dark text-gray-400 border-gray-600 hover:bg-gray-700"
      )}
    >
      {label}
    </button>
  );

  const ToggleButton = ({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) => (
    <button
      onClick={onClick}
      className={cn(
        "px-3 py-2 rounded-md text-xs font-semibold transition-all",
        isActive
          ? "bg-cockpit-primary text-white"
          : "bg-cockpit-dark text-gray-400 hover:bg-gray-700"
      )}
    >
      {label}
    </button>
  );

  return (
    <div className={cn("bg-cockpit-panel border-2 border-cockpit-dark p-4 rounded-lg", className)}>
      <div className="text-center mb-4 border-b border-gray-700 pb-2">
        <h3 className="text-sm font-bold text-gray-300">EFIS CONTROL PANEL</h3>
        <p className="text-xs text-gray-500">Electronic Flight Instrument System</p>
      </div>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Left Controls */}
        <div className="space-y-4">
          {/* Range Control */}
          <div className="flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-2">RANGE (NM)</span>
            <div className="grid grid-cols-3 gap-2">
              {rangeOptions.map((r) => (
                <button
                  key={r}
                  onClick={() => handleRangeChange(r)}
                  className={cn(
                    "px-2 py-1 rounded text-xs font-mono font-bold transition-all",
                    range === r
                      ? "bg-display-amber text-black"
                      : "bg-cockpit-dark text-gray-400 hover:bg-gray-700"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          
          {/* Display Modes */}
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs text-gray-400">DISPLAY MODE</span>
            <div className="grid grid-cols-3 gap-2">
              <ModeButton value="ROSE" label="ROSE" />
              <ModeButton value="ARC" label="ARC" />
              <ModeButton value="NAV" label="NAV" />
              <ModeButton value="PLAN" label="PLAN" />
              <ModeButton value="ILS" label="ILS" />
            </div>
          </div>
          
          {/* QNH Control */}
          <div className="flex flex-col items-center">
            <span className="text-xs text-gray-400 mb-1">QNH (hPa)</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleQNHChange(-1)}
                className="w-8 h-8 rounded bg-cockpit-dark hover:bg-gray-700 flex items-center justify-center"
              >
                <MinusCircle className="w-4 h-4 text-white" />
              </button>
              
              <div className="w-20 h-10 bg-black border border-gray-600 flex items-center justify-center">
                <span className="text-display-amber font-mono font-bold">{qnh}</span>
              </div>
              
              <button
                onClick={() => handleQNHChange(1)}
                className="w-8 h-8 rounded bg-cockpit-dark hover:bg-gray-700 flex items-center justify-center"
              >
                <PlusCircle className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Right Controls */}
        <div className="space-y-4">
          {/* Overlay Toggles */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400 mb-1">OVERLAYS</span>
            <ToggleButton
              label="WEATHER"
              isActive={weatherOverlay}
              onClick={() => handleToggle('weatherOverlay', !weatherOverlay)}
            />
            <ToggleButton
              label="TERRAIN"
              isActive={terrainOverlay}
              onClick={() => handleToggle('terrainOverlay', !terrainOverlay)}
            />
            <ToggleButton
              label="TRAFFIC"
              isActive={trafficOverlay}
              onClick={() => handleToggle('trafficOverlay', !trafficOverlay)}
            />
          </div>

          {/* Weather Radar Controls */}
          {weatherOverlay && (
            <div className="flex flex-col gap-3 pt-3 border-t border-gray-700">
              <span className="text-xs text-gray-400">WXR CONTROLS</span>
              
              {/* Gain Control */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-gray-500 mb-1">GAIN</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleGainChange(-5)}
                    className="w-6 h-6 rounded bg-cockpit-dark hover:bg-gray-700 flex items-center justify-center"
                  >
                    <MinusCircle className="w-3 h-3 text-white" />
                  </button>
                  
                  <div className="w-16 h-8 bg-black border border-display-green/40 flex items-center justify-center">
                    <span className="text-display-green font-mono text-xs font-bold">{wxrGain}</span>
                  </div>
                  
                  <button
                    onClick={() => handleGainChange(5)}
                    className="w-6 h-6 rounded bg-cockpit-dark hover:bg-gray-700 flex items-center justify-center"
                  >
                    <PlusCircle className="w-3 h-3 text-white" />
                  </button>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded mt-1.5 overflow-hidden">
                  <div 
                    className="h-full bg-display-green transition-all duration-200"
                    style={{ width: `${wxrGain}%` }}
                  />
                </div>
              </div>

              {/* Tilt Control */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] text-gray-500 mb-1">TILT</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleTiltChange(-1)}
                    className="w-6 h-6 rounded bg-cockpit-dark hover:bg-gray-700 flex items-center justify-center"
                  >
                    <MinusCircle className="w-3 h-3 text-white" />
                  </button>
                  
                  <div className="w-16 h-8 bg-black border border-display-amber/40 flex items-center justify-center">
                    <span className="text-display-amber font-mono text-xs font-bold">
                      {wxrTilt > 0 ? '+' : ''}{wxrTilt}°
                    </span>
                  </div>
                  
                  <button
                    onClick={() => handleTiltChange(1)}
                    className="w-6 h-6 rounded bg-cockpit-dark hover:bg-gray-700 flex items-center justify-center"
                  >
                    <PlusCircle className="w-3 h-3 text-white" />
                  </button>
                </div>
                <div className="w-full h-1.5 bg-gray-800 rounded mt-1.5 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-0.5 h-full bg-gray-600" />
                  </div>
                  <div 
                    className="absolute top-0 h-full bg-display-amber transition-all duration-200"
                    style={{ 
                      left: wxrTilt >= 0 ? '50%' : `${50 + (wxrTilt / 15) * 50}%`,
                      width: `${Math.abs(wxrTilt / 15) * 50}%`
                    }}
                  />
                </div>
              </div>
            </div>
          )}
          
          {/* Navigation Aids */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400 mb-1">NAV AIDS</span>
            <ToggleButton
              label="VOR"
              isActive={vorOverlay}
              onClick={() => handleToggle('vorOverlay', !vorOverlay)}
            />
            <ToggleButton
              label="NDB"
              isActive={ndbOverlay}
              onClick={() => handleToggle('ndbOverlay', !ndbOverlay)}
            />
            <ToggleButton
              label="WAYPOINTS"
              isActive={waypointOverlay}
              onClick={() => handleToggle('waypointOverlay', !waypointOverlay)}
            />
          </div>
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="mt-4 pt-3 border-t border-gray-700 flex justify-between text-xs">
        <span className={cn(
          "font-mono",
          weatherOverlay ? "text-display-green" : "text-gray-500"
        )}>
          WX: {weatherOverlay ? "ON" : "OFF"}
        </span>
        <span className="text-display-cyan font-mono">MODE: {mode}</span>
        <span className={cn(
          "font-mono",
          terrainOverlay ? "text-display-amber" : "text-gray-500"
        )}>
          TERR: {terrainOverlay ? "ON" : "OFF"}
        </span>
      </div>
    </div>
  );
};

export default EFISControl;
