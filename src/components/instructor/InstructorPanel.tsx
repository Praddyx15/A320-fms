import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useStore } from "@/state/store";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  AlertTriangle, X, Zap, Wind, CloudRain, Gauge,
  Settings, ChevronDown, ChevronUp
} from "lucide-react";

interface InstructorPanelProps {
  className?: string;
  onClose?: () => void;
}

const InstructorPanel: React.FC<InstructorPanelProps> = ({ className, onClose }) => {
  const {
    instructorState,
    setInstructorState,
    injectFailure,
    removeFailure,
    weatherState,
    setWeatherState,
    flightPhase,
    setFlightPhase,
    engineStatus,
    setEngineStatus,
    systemsState,
    setSystemsState,
  } = useStore();

  const [expanded, setExpanded] = useState(true);

  const failures = [
    { id: "ENGINE_1_FAIL", label: "Engine 1 Failure", icon: Zap },
    { id: "GNSS_DRIFT", label: "GNSS Drift", icon: Settings },
    { id: "HYDRAULIC_YELLOW", label: "Hydraulic Yellow Fail", icon: AlertTriangle },
    { id: "GENERATOR_OFF", label: "Generator 1 Off", icon: Zap },
  ];

  const phases: Array<{ value: string; label: string }> = [
    { value: "preflight", label: "Preflight" },
    { value: "taxi", label: "Taxi" },
    { value: "takeoff", label: "Takeoff" },
    { value: "climb", label: "Climb" },
    { value: "cruise", label: "Cruise" },
    { value: "descent", label: "Descent" },
    { value: "approach", label: "Approach" },
    { value: "landing", label: "Landing" },
    { value: "postflight", label: "Postflight" },
  ];

  const handleFailureToggle = (failureId: string) => {
    if (instructorState.failuresInjected.includes(failureId)) {
      removeFailure(failureId);
      
      // Remove failure effects
      switch (failureId) {
        case "ENGINE_1_FAIL":
          setEngineStatus([true, engineStatus[1]]);
          break;
        case "GNSS_DRIFT":
          setSystemsState({ gnss: { ...systemsState.gnss, drift: 0 } });
          break;
        case "HYDRAULIC_YELLOW":
          setSystemsState({ hydraulic: { ...systemsState.hydraulic, yellow: true } });
          break;
        case "GENERATOR_OFF":
          setSystemsState({ electrical: { ...systemsState.electrical, gen1: true } });
          break;
      }
    } else {
      injectFailure(failureId);
      
      // Apply failure effects
      switch (failureId) {
        case "ENGINE_1_FAIL":
          setEngineStatus([false, engineStatus[1]]);
          break;
        case "GNSS_DRIFT":
          setSystemsState({ gnss: { ...systemsState.gnss, drift: 2 } });
          break;
        case "HYDRAULIC_YELLOW":
          setSystemsState({ hydraulic: { ...systemsState.hydraulic, yellow: false } });
          break;
        case "GENERATOR_OFF":
          setSystemsState({ electrical: { ...systemsState.electrical, gen1: false } });
          break;
      }
    }
  };

  return (
    <div className={cn(
      "fixed top-20 right-4 w-96 bg-cockpit-panel border-2 border-amber-500 rounded-lg shadow-2xl z-50",
      className
    )}>
      <div className="flex items-center justify-between p-3 border-b border-amber-500/30 bg-amber-900/20">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-amber-500" />
          <h3 className="text-white font-semibold">Instructor Panel</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="text-white hover:bg-amber-900/30"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
          {onClose && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-amber-900/30"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {expanded && (
        <div className="p-4 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
          {/* Instructor Mode Toggle */}
          <div className="flex items-center justify-between">
            <Label className="text-white">Instructor Mode</Label>
            <Switch
              checked={instructorState.isActive}
              onCheckedChange={(checked) => setInstructorState({ isActive: checked })}
            />
          </div>

          {instructorState.isActive && (
            <>
              {/* Failure Injection */}
              <div className="space-y-2">
                <Label className="text-amber-400 text-sm font-semibold">Failure Injection</Label>
                <div className="space-y-2">
                  {failures.map((failure) => {
                    const Icon = failure.icon;
                    const isActive = instructorState.failuresInjected.includes(failure.id);
                    return (
                      <div
                        key={failure.id}
                        className={cn(
                          "flex items-center justify-between p-2 rounded border cursor-pointer transition-colors",
                          isActive
                            ? "bg-red-900/30 border-red-500"
                            : "bg-gray-800 border-gray-700 hover:bg-gray-700"
                        )}
                        onClick={() => handleFailureToggle(failure.id)}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className={cn("w-4 h-4", isActive ? "text-red-400" : "text-gray-400")} />
                          <span className={cn("text-sm", isActive ? "text-red-300" : "text-gray-300")}>
                            {failure.label}
                          </span>
                        </div>
                        <div
                          className={cn(
                            "w-3 h-3 rounded-full",
                            isActive ? "bg-red-500" : "bg-gray-600"
                          )}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Weather Controls */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-amber-400 text-sm font-semibold">Weather Override</Label>
                  <Switch
                    checked={instructorState.weatherOverride}
                    onCheckedChange={(checked) => setInstructorState({ weatherOverride: checked })}
                  />
                </div>

                {instructorState.weatherOverride && (
                  <div className="space-y-3 pl-2">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label className="text-white text-xs flex items-center gap-1">
                          <Wind className="w-3 h-3" />
                          Wind Heading
                        </Label>
                        <span className="text-cyan-400 text-xs">{weatherState.windHeading}°</span>
                      </div>
                      <Slider
                        min={0}
                        max={359}
                        step={1}
                        value={[weatherState.windHeading]}
                        onValueChange={(value) => setWeatherState({ windHeading: value[0] })}
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label className="text-white text-xs flex items-center gap-1">
                          <Gauge className="w-3 h-3" />
                          Wind Speed
                        </Label>
                        <span className="text-cyan-400 text-xs">{weatherState.windSpeed} KTS</span>
                      </div>
                      <Slider
                        min={0}
                        max={80}
                        step={1}
                        value={[weatherState.windSpeed]}
                        onValueChange={(value) => setWeatherState({ windSpeed: value[0] })}
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label className="text-white text-xs flex items-center gap-1">
                          <CloudRain className="w-3 h-3" />
                          Turbulence
                        </Label>
                        <span className="text-cyan-400 text-xs">{weatherState.turbulence}/10</span>
                      </div>
                      <Slider
                        min={0}
                        max={10}
                        step={1}
                        value={[weatherState.turbulence]}
                        onValueChange={(value) => setWeatherState({ turbulence: value[0] })}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Phase Override */}
              <div className="space-y-2">
                <Label className="text-amber-400 text-sm font-semibold">Phase Override</Label>
                <Select
                  value={flightPhase}
                  onValueChange={(value) => setFlightPhase(value as any)}
                >
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {phases.map((phase) => (
                      <SelectItem key={phase.value} value={phase.value}>
                        {phase.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Active Failures Summary */}
              {instructorState.failuresInjected.length > 0 && (
                <div className="mt-4 p-3 bg-red-900/20 border border-red-500/30 rounded">
                  <div className="text-xs text-red-300 font-semibold mb-2">Active Failures:</div>
                  <div className="text-xs text-red-400 space-y-1">
                    {instructorState.failuresInjected.map((id) => (
                      <div key={id}>• {failures.find((f) => f.id === id)?.label}</div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default InstructorPanel;
