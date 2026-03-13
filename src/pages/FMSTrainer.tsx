import React, { useState, useEffect } from "react";
import { useFMSStore } from "@/state/store";
import PreFlightSetup from "@/components/setup/PreFlightSetup";
import { usePhysicsSim } from "@/core/usePhysicsSim";
import { useTelemetryWS } from "@/core/useTelemetryWS";
import { InterfaceModeSelector } from "@/components/layout/InterfaceModeSelector";
import PFD from "@/components/displays/PFD";
import ND from "@/components/displays/ND";
import FCU from "@/components/controls/FCU";
import ECAM from "@/components/displays/ECAM";
import MCDU from "@/components/displays/mcdu/MCDU";
import EFISControl from "@/components/displays/EFISControl";
import ThrottleQuadrant from "@/components/controls/ThrottleQuadrant";
import Yoke from "@/components/controls/Yoke";
import RudderPedals from "@/components/controls/RudderPedals";
import AutopilotIndicator from "@/components/controls/AutopilotIndicator";
import InstructorPanel from "@/components/instructor/InstructorPanel";
import ScenarioManager from "@/components/instructor/ScenarioManager";
import AICoach from "@/components/ai/AICoach";
import AnalyticsDashboard from "@/components/analytics/AnalyticsDashboard";
import { Button } from "@/components/ui/button";
import { Settings, Brain, BarChart3, BookOpen, ChevronLeft, ChevronRight, Gauge, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { BasicInstrumentsPanel } from "@/components/instruments/BasicInstrumentsPanel";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";

const FMSTrainer = () => {
  const {
    setupComplete,
    controlsState,
    flightData,
    flightPhase,
    engineData,
    setEngineData,
    engineStatus,
    addTelemetrySnapshot
  } = useFMSStore();

  // Enable physics simulation (mock)
  // usePhysicsSim(); // Disabled in favor of C++ backend telemetry

  // Connect to C++ backend via WebSocket
  useTelemetryWS();

  // Panel visibility states
  const [showInstructor, setShowInstructor] = useState(false);
  const [showBasicInstruments, setShowBasicInstruments] = useState(false);
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);

  // Modal states
  const [engineSystemsModal, setEngineSystemsModal] = useState(false);
  const [analyticsModal, setAnalyticsModal] = useState(false);
  const [aiCoachModal, setAiCoachModal] = useState(false);
  const [scenariosModal, setScenariosModal] = useState(false);

  // Keyboard shortcut for Basic Instruments (Ctrl+B)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        setShowBasicInstruments(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Simulate engine parameters based on throttle and phase
  useEffect(() => {
    const interval = setInterval(() => {
      const baseN1 = {
        'preflight': 20,
        'taxi': 30,
        'takeoff': 95,
        'climb': 90,
        'cruise': 80,
        'descent': 65,
        'approach': 55,
        'landing': 60,
        'postflight': 25
      }[flightPhase] || 0;

      const baseEGT = {
        'preflight': 350,
        'taxi': 420,
        'takeoff': 820,
        'climb': 750,
        'cruise': 650,
        'descent': 550,
        'approach': 520,
        'landing': 540,
        'postflight': 380
      }[flightPhase] || 0;

      const thrustFactor = (controlsState.engine1Thrust + controlsState.engine2Thrust) / 200;

      setEngineData({
        n1Left: engineStatus[0] ? Math.round(baseN1 + controlsState.engine1Thrust * 0.5) : 0,
        n1Right: engineStatus[1] ? Math.round(baseN1 + controlsState.engine2Thrust * 0.5) : 0,
        egtLeft: engineStatus[0] ? Math.round(baseEGT + controlsState.engine1Thrust * 3) : 0,
        egtRight: engineStatus[1] ? Math.round(baseEGT + controlsState.engine2Thrust * 3) : 0,
        fuelFlowLeft: engineStatus[0] ? parseFloat(((baseN1 / 10) * thrustFactor).toFixed(1)) : 0,
        fuelFlowRight: engineStatus[1] ? parseFloat(((baseN1 / 10) * thrustFactor).toFixed(1)) : 0,
        oilPressureLeft: engineStatus[0] ? 37 : 0,
        oilPressureRight: engineStatus[1] ? 37 : 0,
        oilTempLeft: engineStatus[0] ? 80 : 0,
        oilTempRight: engineStatus[1] ? 80 : 0,
        vibrationLeft: engineStatus[0] ? 0.2 : 0,
        vibrationRight: engineStatus[1] ? 0.2 : 0
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [flightPhase, controlsState.engine1Thrust, controlsState.engine2Thrust, engineStatus, setEngineData]);

  // Record telemetry snapshots
  useEffect(() => {
    const interval = setInterval(() => {
      addTelemetrySnapshot({
        timestamp: Date.now(),
        phase: flightPhase,
        pitch: controlsState.pitch,
        roll: controlsState.roll,
        heading: controlsState.heading,
        ias: controlsState.ias,
        altitude: controlsState.altitude,
        vsi: controlsState.vsi,
        mach: controlsState.mach,
        groundSpeed: controlsState.groundSpeed,
        engine1Thrust: controlsState.engine1Thrust,
        engine2Thrust: controlsState.engine2Thrust,
        fuelRemaining: flightData.tripFuel
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [controlsState, flightPhase, flightData.tripFuel, addTelemetrySnapshot]);

  // Show pre-flight setup if not completed
  if (!setupComplete) {
    return <PreFlightSetup />;
  }

  return (
    <div className="h-screen w-screen bg-cockpit-dark overflow-hidden flex flex-col">
      {/* Top Bar - Airbus Standard Header */}
      <header className="h-12 bg-black border-b border-cockpit-border flex items-center justify-between px-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-display-green animate-pulse" />
          <h1 className="text-white font-fcu text-sm font-bold tracking-widest">
            AIRBUS A320neo FMS TRAINER
          </h1>
          <span className="text-xs text-gray-500 font-mono">
            | CFM LEAP-1A | FMS v10.2
          </span>
        </div>

          <div className="flex items-center gap-2">
            <InterfaceModeSelector />

            <Button
              size="sm"
              variant="ghost"
              onClick={() => window.location.href = '/training'}
              className="text-xs h-8 text-display-cyan hover:bg-display-cyan/10"
            >
              <GraduationCap className="w-3 h-3 mr-1" />
              TRAINING
            </Button>

            <Button
              size="sm"
              variant="ghost"
              onClick={() => window.location.href = '/exam'}
              className="text-xs h-8 text-display-amber hover:bg-display-amber/10"
            >
              <BarChart3 className="w-3 h-3 mr-1" />
              EXAM
            </Button>

            <Button
              size="sm"
              variant="ghost"
            onClick={() => setEngineSystemsModal(true)}
            className="text-xs h-8 text-gray-400 hover:text-white hover:bg-cockpit-panel"
          >
            <Gauge className="w-3 h-3 mr-1" />
            ENGINE/SYSTEMS
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowInstructor(!showInstructor)}
            className={cn(
              "text-xs h-8",
              showInstructor ? "bg-cockpit-primary text-white" : "text-gray-400 hover:text-white hover:bg-cockpit-panel"
            )}
          >
            <Settings className="w-3 h-3 mr-1" />
            INSTRUCTOR
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setScenariosModal(true)}
            className="text-xs h-8 text-gray-400 hover:text-white hover:bg-cockpit-panel"
          >
            <BookOpen className="w-3 h-3 mr-1" />
            SCENARIOS
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setAiCoachModal(true)}
            className="text-xs h-8 text-gray-400 hover:text-white hover:bg-cockpit-panel"
          >
            <Brain className="w-3 h-3 mr-1" />
            AI COACH
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setAnalyticsModal(true)}
            className="text-xs h-8 text-gray-400 hover:text-white hover:bg-cockpit-panel"
          >
            <BarChart3 className="w-3 h-3 mr-1" />
            ANALYTICS
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowBasicInstruments(!showBasicInstruments)}
            className={cn(
              "text-xs h-8",
              showBasicInstruments ? "bg-cockpit-primary text-white" : "text-gray-400 hover:text-white hover:bg-cockpit-panel"
            )}
            title="Toggle Basic Instruments (Ctrl+B)"
          >
            <Gauge className="w-3 h-3 mr-1" />
            BASIC INSTRUMENTS
          </Button>

          <div className="ml-4 text-xs text-display-cyan font-mono">
            UTC {new Date().toISOString().slice(11, 19)}
          </div>
        </div>
      </header>

      {/* Main Cockpit Layout - 3 Columns: Controls | Displays | MCDU */}
      <main className="flex-1 overflow-hidden min-h-0">
        <ResizablePanelGroup direction="horizontal" className="w-full h-full">
          {/* LEFT COLUMN - Flight Controls & Instructor */}
          <ResizablePanel
            defaultSize={18}
            minSize={10}
            maxSize={25}
            className={cn(
              "transition-all duration-300",
              leftPanelCollapsed && "!flex-[0_0_48px]"
            )}
          >
            <div className="h-full flex flex-col border-r border-cockpit-border">
              {/* Collapse Toggle */}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
                className="h-8 w-full text-gray-400 hover:text-white hover:bg-cockpit-panel flex-shrink-0"
              >
                {leftPanelCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </Button>

              {!leftPanelCollapsed && (
                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                  {/* Autopilot Status */}
                  <AutopilotIndicator />

                  {/* Yoke Control */}
                  <Yoke />

                  {/* Rudder Pedals */}
                  <RudderPedals />

                  {/* Instructor Panel (Collapsible) */}
                  {showInstructor && <InstructorPanel />}
                </div>
              )}
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle className="bg-cockpit-border hover:bg-cockpit-primary transition-colors" />

          {/* CENTER COLUMN - Primary Flight Displays (PFD + ND) */}
          <ResizablePanel defaultSize={48} minSize={35} maxSize={60}>
            <div className="h-full flex flex-col gap-2 overflow-hidden">
              {/* FCU - Flight Control Unit */}
              <div className="flex-shrink-0 h-20 px-2">
                <FCU />
              </div>

              {/* PFD and ND Stacked Vertically */}
              <div className="flex-1 flex flex-col gap-2 min-h-0">
                {/* PFD - Primary Flight Display */}
                <div className="flex-1 min-h-0 overflow-hidden">
                  <PFD />
                </div>

                {/* ND - Navigation Display */}
                <div className="flex-1 min-h-0 overflow-hidden">
                  <ND />
                </div>
              </div>

            </div>
          </ResizablePanel>

          <ResizableHandle withHandle className="bg-cockpit-border hover:bg-cockpit-primary transition-colors" />

          {/* RIGHT COLUMN - MCDU, EFIS, Throttles */}
          <ResizablePanel
            defaultSize={34}
            minSize={25}
            maxSize={45}
            className={cn(
              "transition-all duration-300",
              rightPanelCollapsed && "!flex-[0_0_48px]"
            )}
          >
            <div className="h-full flex flex-col border-l border-cockpit-border shadow-[-2px_0_8px_rgba(0,0,0,0.3)]">
              {/* Collapse Toggle */}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setRightPanelCollapsed(!rightPanelCollapsed)}
                className="h-8 w-full text-gray-400 hover:text-white hover:bg-cockpit-panel flex-shrink-0"
              >
                {rightPanelCollapsed ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </Button>

              {!rightPanelCollapsed && (
                <div className="flex-1 flex flex-col p-3 gap-3 overflow-y-auto">
                  {/* MCDU - Multifunction Control and Display Unit (Priority Component) */}
                  <div className="flex-shrink-0 flex items-center justify-center">
                    <div className="w-full max-w-md">
                      <MCDU />
                    </div>
                  </div>

                  {/* EFIS Control Panel */}
                  <div className="flex-shrink-0">
                    <EFISControl />
                  </div>

                  {/* Throttle Quadrant */}
                  <div className="flex-shrink-0">
                    <ThrottleQuadrant />
                  </div>
                </div>
              )}
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>

      {/* Footer - System Status Bar */}
      <footer className="h-8 bg-black border-t border-cockpit-border flex items-center justify-between px-4 text-xs font-mono flex-shrink-0">
        <div className="flex items-center gap-4">
          <span className="text-display-green">● SYSTEMS NOMINAL</span>
          <span className="text-gray-600">|</span>
          <span className="text-display-cyan">SIM MODE ACTIVE</span>
          <span className="text-gray-600">|</span>
          <span className="text-gray-400">
            {flightData.departure} → {flightData.destination}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-gray-400">
            {flightData.flightNumber} / {flightData.callsign}
          </span>
          <span className="text-gray-600">|</span>
          <span className="text-gray-400">
            FL{Math.round(controlsState.altitude / 100)}
          </span>
          <span className="text-gray-600">|</span>
          <span className="text-display-amber">
            {Math.round(controlsState.ias)} KTS
          </span>
        </div>
      </footer>

      {/* Basic Instruments Overlay */}
      {showBasicInstruments && (
        <BasicInstrumentsPanel onClose={() => setShowBasicInstruments(false)} />
      )}

      {/* Engine/Systems Modal */}
      {engineSystemsModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-cockpit-panel border-2 border-cockpit-border rounded-lg shadow-2xl w-full max-w-5xl max-h-[85vh] overflow-hidden flex flex-col">
            <div className="h-12 bg-cockpit-dark border-b border-cockpit-border flex items-center justify-between px-4">
              <h2 className="text-display-cyan font-bold tracking-wider">ENGINE / SYSTEMS DISPLAY</h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setEngineSystemsModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <ECAM />
            </div>
          </div>
        </div>
      )}

      {/* Analytics Modal */}
      {analyticsModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-cockpit-panel border-2 border-cockpit-border rounded-lg shadow-2xl w-full max-w-6xl max-h-[85vh] overflow-hidden flex flex-col">
            <div className="h-12 bg-cockpit-dark border-b border-cockpit-border flex items-center justify-between px-4">
              <h2 className="text-display-cyan font-bold tracking-wider">FLIGHT ANALYTICS</h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setAnalyticsModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <AnalyticsDashboard />
            </div>
          </div>
        </div>
      )}

      {/* AI Coach Modal */}
      {aiCoachModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-cockpit-panel border-2 border-cockpit-border rounded-lg shadow-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col">
            <div className="h-12 bg-cockpit-dark border-b border-cockpit-border flex items-center justify-between px-4">
              <h2 className="text-display-cyan font-bold tracking-wider">AI FLIGHT COACH</h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setAiCoachModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <AICoach />
            </div>
          </div>
        </div>
      )}

      {/* Training Scenarios Modal */}
      {scenariosModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-cockpit-panel border-2 border-cockpit-border rounded-lg shadow-2xl w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col">
            <div className="h-12 bg-cockpit-dark border-b border-cockpit-border flex items-center justify-between px-4">
              <h2 className="text-display-cyan font-bold tracking-wider">TRAINING SCENARIOS</h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setScenariosModal(false)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <ScenarioManager />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FMSTrainer;
