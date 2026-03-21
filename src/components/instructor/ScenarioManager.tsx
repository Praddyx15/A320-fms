import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useStore } from "@/state/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Save, Upload, Download, Trash2, FolderOpen
} from "lucide-react";
import { toast } from "sonner";

interface ScenarioManagerProps {
  className?: string;
}

interface Scenario {
  name: string;
  timestamp: number;
  flightData: any;
  weatherState: any;
  failuresInjected: string[];
  flightPhase: string;
}

const ScenarioManager: React.FC<ScenarioManagerProps> = ({ className }) => {
  const store = useStore();
  const [scenarioName, setScenarioName] = useState("");
  const [savedScenarios, setSavedScenarios] = useState<Scenario[]>(() => {
    const stored = localStorage.getItem("fms-scenarios");
    return stored ? JSON.parse(stored) : [];
  });

  // Predefined training scenarios
  const trainingScenarios = [
    {
      name: "Normal Takeoff",
      phase: "takeoff",
      ias: 155,
      altitude: 1500,
      heading: 90,
      pitch: 12,
      roll: 0,
      n1: 95,
      description: "Standard departure from runway with V1 at 138kt"
    },
    {
      name: "ILS Approach (Low Visibility)",
      phase: "approach",
      ias: 140,
      altitude: 2000,
      heading: 270,
      pitch: -3,
      roll: 0,
      n1: 55,
      description: "Instrument approach in IMC with CAT III autoland"
    },
    {
      name: "Engine Failure at V1",
      phase: "takeoff",
      ias: 138,
      altitude: 500,
      heading: 90,
      pitch: 8,
      roll: -2,
      n1: 50,
      description: "Left engine failure at rotation speed - continue takeoff"
    },
    {
      name: "Moderate Turbulence Flight",
      phase: "cruise",
      ias: 280,
      altitude: 35000,
      heading: 180,
      pitch: 1,
      roll: 3,
      n1: 82,
      description: "Cruise flight in moderate turbulence - maintain altitude"
    },
    {
      name: "Cruise Level Change",
      phase: "cruise",
      ias: 290,
      altitude: 38000,
      heading: 45,
      pitch: 0,
      roll: 0,
      n1: 80,
      description: "Level cruise flight at FL380 - economy cruise speed"
    }
  ];

  const loadTrainingScenario = (scenario: typeof trainingScenarios[0]) => {
    // Update control states to match scenario
    store.setControlsState({
      ias: scenario.ias,
      altitude: scenario.altitude,
      heading: scenario.heading,
      pitch: scenario.pitch,
      roll: scenario.roll,
    });
    store.setFlightPhase(scenario.phase as any);
    
    // Update engine data
    store.setEngineData({
      n1Left: scenario.n1,
      n1Right: scenario.n1,
      egtLeft: scenario.phase === 'takeoff' ? 820 : scenario.phase === 'cruise' ? 650 : 550,
      egtRight: scenario.phase === 'takeoff' ? 820 : scenario.phase === 'cruise' ? 650 : 550,
      fuelFlowLeft: scenario.n1 / 10,
      fuelFlowRight: scenario.n1 / 10,
      oilPressureLeft: 37,
      oilPressureRight: 37,
      oilTempLeft: 80,
      oilTempRight: 80,
      vibrationLeft: 0.3,
      vibrationRight: 0.3,
    });
    
    toast.success(`Training Scenario: ${scenario.name}`, {
      description: scenario.description
    });
  };

  const saveScenario = () => {
    if (!scenarioName.trim()) {
      toast.error("Please enter a scenario name");
      return;
    }

    const scenario: Scenario = {
      name: scenarioName,
      timestamp: Date.now(),
      flightData: store.flightData,
      weatherState: store.weatherState,
      failuresInjected: store.instructorState.failuresInjected,
      flightPhase: store.flightPhase,
    };

    const updated = [...savedScenarios, scenario].slice(-10); // Keep last 10
    setSavedScenarios(updated);
    localStorage.setItem("fms-scenarios", JSON.stringify(updated));
    
    toast.success(`Scenario "${scenarioName}" saved`);
    setScenarioName("");
  };

  const loadScenario = (scenario: Scenario) => {
    store.setFlightData("departure", scenario.flightData.departure);
    store.setFlightData("destination", scenario.flightData.destination);
    store.setFlightData("cruiseAltitude", scenario.flightData.cruiseAltitude);
    store.setWeatherState(scenario.weatherState);
    store.setFlightPhase(scenario.flightPhase as any);
    
    // Reapply failures
    scenario.failuresInjected.forEach((failure) => {
      store.injectFailure(failure);
    });
    
    toast.success(`Scenario "${scenario.name}" loaded`);
  };

  const deleteScenario = (index: number) => {
    const updated = savedScenarios.filter((_, i) => i !== index);
    setSavedScenarios(updated);
    localStorage.setItem("fms-scenarios", JSON.stringify(updated));
    toast.success("Scenario deleted");
  };

  const exportScenario = (scenario: Scenario) => {
    const dataStr = JSON.stringify(scenario, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `scenario-${scenario.name.replace(/\s+/g, '-')}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast.success("Scenario exported");
  };

  const importScenario = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const scenario = JSON.parse(event.target?.result as string);
          const updated = [...savedScenarios, scenario].slice(-10);
          setSavedScenarios(updated);
          localStorage.setItem("fms-scenarios", JSON.stringify(updated));
          toast.success(`Scenario "${scenario.name}" imported`);
        } catch (error) {
          toast.error("Invalid scenario file");
        }
      };
      
      reader.readAsText(file);
    };
    
    input.click();
  };

  return (
    <div className={cn("bg-cockpit-panel border-2 border-cockpit-border p-4 rounded-lg", className)}>
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        <FolderOpen className="w-5 h-5" />
        Scenario Manager
      </h3>

      {/* Training Scenarios - Predefined */}
      <div className="mb-6 space-y-3">
        <Label className="text-display-cyan text-sm font-semibold">TRAINING SCENARIOS</Label>
        <div className="grid grid-cols-1 gap-2">
          {trainingScenarios.map((scenario, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-cockpit-border rounded p-3 hover:border-display-cyan transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="text-white font-medium text-sm mb-1">{scenario.name}</div>
                  <div className="text-xs text-gray-400 mb-2">{scenario.description}</div>
                  <div className="flex gap-3 text-xs">
                    <span className="text-display-green">IAS: {scenario.ias}kt</span>
                    <span className="text-display-green">ALT: {scenario.altitude}ft</span>
                    <span className="text-display-green">HDG: {scenario.heading}°</span>
                    <span className="text-display-amber">N1: {scenario.n1}%</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => loadTrainingScenario(scenario)}
                  className="bg-display-cyan text-black hover:bg-display-cyan/80 font-semibold"
                >
                  LOAD
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-cockpit-border my-4"></div>

      {/* Save New Scenario */}
      <div className="space-y-2 mb-4">
        <Label className="text-gray-300 text-sm">Save Current State</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Scenario name..."
            value={scenarioName}
            onChange={(e) => setScenarioName(e.target.value)}
            className="bg-gray-800 border-gray-700 text-white"
          />
          <Button
            onClick={saveScenario}
            className="bg-blue-700 hover:bg-blue-600"
          >
            <Save className="w-4 h-4 mr-1" />
            Save
          </Button>
        </div>
      </div>

      {/* Import */}
      <Button
        onClick={importScenario}
        variant="outline"
        className="w-full mb-4"
      >
        <Upload className="w-4 h-4 mr-2" />
        Import Scenario
      </Button>

      {/* Saved Scenarios List */}
      <div className="space-y-2">
        <Label className="text-gray-300 text-sm">Saved Scenarios ({savedScenarios.length}/10)</Label>
        {savedScenarios.length === 0 ? (
          <div className="text-center text-gray-500 text-sm py-4">
            No saved scenarios
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {savedScenarios.map((scenario, index) => (
              <div
                key={index}
                className="bg-gray-800 border border-gray-700 rounded p-3 space-y-2"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-white font-medium">{scenario.name}</div>
                    <div className="text-xs text-gray-400">
                      {new Date(scenario.timestamp).toLocaleString()}
                    </div>
                    <div className="text-xs text-cyan-400 mt-1">
                      {scenario.flightData.departure} → {scenario.flightData.destination}
                    </div>
                    {scenario.failuresInjected.length > 0 && (
                      <div className="text-xs text-red-400 mt-1">
                        {scenario.failuresInjected.length} failure(s) active
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => loadScenario(scenario)}
                    className="flex-1 bg-green-700 hover:bg-green-600"
                  >
                    Load
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => exportScenario(scenario)}
                  >
                    <Download className="w-3 h-3" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteScenario(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScenarioManager;
