import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PlusCircle, MinusCircle, ChevronUp, ChevronDown } from "lucide-react";
import { useStore } from "@/state/store";

interface FCUProps {
  className?: string;
}

// Airbus FCU Digital Display Component
const FCUDisplay = ({
  value,
  isManaged = false,
  labels = [],
  unit = "",
  size = "medium"
}: {
  value: string | number;
  isManaged?: boolean;
  labels?: string[];
  unit?: string;
  size?: "small" | "medium" | "large";
}) => {
  const displayValue = isManaged ? "---" : value;

  return (
    <div className="relative flex flex-col items-center">
      <div className="flex gap-4 mb-2">
        {labels.map((lbl, idx) => (
          <span key={idx} className="text-[9px] text-display-white/40 font-fcu tracking-[0.2em] uppercase font-bold">
            {lbl}
          </span>
        ))}
      </div>
      <div className={cn(
        "relative bg-black rounded-[4px] flex items-center justify-center min-w-[90px] overflow-hidden",
        "border-2 border-fcu-button/30 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)]",
        size === "small" ? "h-8 px-2" : size === "large" ? "h-14 px-4" : "h-12 px-3",
      )}>
        {/* Glass Reflection Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-10" />
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/20 z-10" />
        
        <div className={cn(
          "font-fcu tabular-nums tracking-[0.15em] leading-none z-0",
          size === "small" ? "text-base" : size === "large" ? "text-3xl" : "text-2xl",
          isManaged ? "text-display-cyan display-glow-cyan" : "text-fcu-text display-glow-amber"
        )}>
          {displayValue}{unit && <span className="text-[0.5em] ml-1 opacity-60 font-sans font-bold">{unit}</span>}
        </div>

        {/* Managed Mode Dot (LED style) */}
        {isManaged && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-display-cyan shadow-[0_0_8px_rgba(0,191,255,0.8)] animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
};

// Airbus FCU Knob Component
const FCUKnob = ({
  value,
  onIncrement,
  onDecrement,
  onPush,
  onPull,
  isManaged = false,
  labels = [],
  unit = ""
}: {
  value: number | string;
  onIncrement: () => void;
  onDecrement: () => void;
  onPush?: () => void;
  onPull?: () => void;
  isManaged?: boolean;
  labels?: string[];
  unit?: string;
}) => (
  <div className="flex flex-col items-center gap-4">
    <FCUDisplay
      value={value}
      isManaged={isManaged}
      labels={labels}
      unit={unit}
    />

    <div className="flex items-center gap-3">
      <button
        className="bg-[#1a1a1a] hover:bg-[#222] w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-[0_2px_4px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] active:shadow-inner text-display-white/20 hover:text-display-white"
        onClick={onDecrement}
      >
        <MinusCircle className="w-4 h-4" />
      </button>

      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Knob Body with Realistic Shading */}
        <div className={cn(
          "w-14 h-14 rounded-full transition-all relative z-10 flex items-center justify-center cursor-pointer",
          "border-[3px] shadow-[0_10px_20px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.1)]",
          isManaged
            ? "border-display-cyan bg-gradient-to-br from-gray-800 to-black"
            : "border-gray-600 bg-gradient-to-br from-gray-700 to-gray-900"
        )}>
          {/* Inner Knob Texture */}
          <div className="absolute inset-0 rounded-full opacity-20 pointer-events-none" 
               style={{ background: 'repeating-conic-gradient(from 0deg, #000 0deg 10deg, transparent 10deg 20deg)' }} />
          
          <div className={cn(
            "w-5 h-5 rounded-full shadow-inner border border-black/40",
            isManaged ? "bg-display-cyan display-glow-cyan" : "bg-gray-500"
          )} />
        </div>

        {/* Push/Pull Realistic Indicators - Always Visible */}
        {onPush && (
          <button
            className="absolute top-[-22px] w-full flex flex-col items-center group z-20"
            onClick={onPush}
          >
            <span className="text-[7px] text-display-cyan font-bold tracking-widest transition-opacity uppercase mb-1">Push Managed</span>
            <div className="w-1 h-3 bg-display-cyan/60 group-hover:bg-display-cyan rounded-full transition-colors" />
          </button>
        )}

        {onPull && (
          <button
            className="absolute bottom-[-22px] w-full flex flex-col items-center group z-20"
            onClick={onPull}
          >
            <div className="w-1 h-3 bg-gray-600 group-hover:bg-display-amber rounded-full transition-colors mb-1" />
            <span className="text-[7px] text-display-amber/60 group-hover:text-display-amber font-bold tracking-widest transition-opacity uppercase">Pull Selected</span>
          </button>
        )}
      </div>

      <button
        className="bg-[#1a1a1a] hover:bg-[#222] w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-[0_2px_4px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] active:shadow-inner text-display-white/20 hover:text-display-white"
        onClick={onIncrement}
      >
        <PlusCircle className="w-4 h-4" />
      </button>
    </div>
  </div>
);

// High-Fidelity FCU Mode Button
const FCUModeButton = ({
  label,
  isActive,
  onClick,
  className
}: {
  label: string | React.ReactNode;
  isActive: boolean;
  onClick: () => void;
  className?: string;
}) => (
  <button
    className={cn(
      "min-w-[64px] h-12 px-3 rounded-md font-bold font-fcu tracking-widest transition-all relative overflow-hidden",
      "border-2 flex flex-col items-center justify-center gap-2",
      "shadow-[0_4px_8px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)]",
      isActive
        ? "bg-[#222] border-display-green text-display-white"
        : "bg-[#1a1a1a] border-gray-700/50 text-display-white/40 hover:bg-[#1c1c1c] hover:text-display-white"
    , className)}
    onClick={onClick}
  >
    {/* Inner Button Depth */}
    <div className="absolute inset-x-1 top-0.5 h-px bg-white/5" />
    
    <div className={cn(
      "w-6 h-1.5 rounded-sm transition-all duration-300",
      isActive ? "bg-display-green shadow-[0_0_10px_rgba(52,211,153,1)]" : "bg-gray-900"
    )} />
    <div className="uppercase text-[9px] text-center font-black leading-tight tracking-[0.1em]">{label}</div>
  </button>
);

const FCU: React.FC<FCUProps> = ({ className }) => {
  const { controlsState, setControlsState } = useStore();

  const handleSpeedChange = (direction: number) => {
    const val = controlsState.selectedSpeed + (direction * 1);
    setControlsState({ selectedSpeed: Math.max(100, Math.min(400, val)) });
  };

  const handleHeadingChange = (direction: number) => {
    const val = (controlsState.selectedHeading + direction + 360) % 360;
    setControlsState({ selectedHeading: val });
  };

  const handleAltitudeChange = (direction: number) => {
    const increment = controlsState.altitudeIncrement;
    const val = Math.max(0, controlsState.selectedAltitude + (direction * increment));
    setControlsState({ selectedAltitude: val });
  };

  const handleVerticalSpeedChange = (direction: number) => {
    const val = Math.max(-8000, Math.min(6000, controlsState.verticalSpeed + (direction * 100)));
    setControlsState({ verticalSpeed: val });
  };

  const toggleAutopilot = (system: "AP1" | "AP2" | "ATHR" | "APPR" | "LOC") => {
    switch (system) {
      case "AP1": setControlsState({ ap1Active: !controlsState.ap1Active }); break;
      case "AP2": setControlsState({ ap2Active: !controlsState.ap2Active }); break;
      case "ATHR": setControlsState({ athrActive: !controlsState.athrActive }); break;
      case "APPR": setControlsState({ apprArmed: !controlsState.apprArmed }); break;
      case "LOC": setControlsState({ locActive: !controlsState.locActive }); break;
    }
  };

  return (
    <div className={cn(
      "bg-[#1c1c1c] border-[6px] border-[#2a2a2a] rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.9),inset_0_2px_4px_rgba(255,255,255,0.05)] p-8 min-h-[300px] w-full max-w-6xl mx-auto relative overflow-hidden",
      className
    )}>
      {/* Decorative Screws (Hardware Realism) */}
      <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-gray-800 shadow-inner border border-black/40" />
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gray-800 shadow-inner border border-black/40" />
      <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-gray-800 shadow-inner border border-black/40" />
      <div className="absolute bottom-3 right-3 w-2 h-2 rounded-full bg-gray-800 shadow-inner border border-black/40" />

      {/* 5-Column High-Fidelity Flight Control Grid */}
      <div className="grid grid-cols-5 gap-0 items-start h-full">
        
        {/* SPD Section */}
        <div className="flex flex-col items-center justify-between h-full py-1 border-r border-white/5 pr-4">
          <FCUKnob
            value={controlsState.selectedSpeed}
            onIncrement={() => handleSpeedChange(1)}
            onDecrement={() => handleSpeedChange(-1)}
            onPush={() => setControlsState({ speedMode: "MANAGED" })}
            onPull={() => setControlsState({ speedMode: "SELECTED" })}
            isManaged={controlsState.speedMode === "MANAGED"}
            labels={["SPD", "MACH"]}
          />
          <FCUModeButton
            label="SPD MACH"
            isActive={controlsState.speedIsMach}
            onClick={() => setControlsState({ speedIsMach: !controlsState.speedIsMach })}
            className="mt-6"
          />
        </div>

        {/* HDG Section */}
        <div className="flex flex-col items-center justify-between h-full py-1 border-r border-white/5 px-6">
          <FCUKnob
            value={controlsState.selectedHeading.toString().padStart(3, '0')}
            onIncrement={() => handleHeadingChange(1)}
            onDecrement={() => handleHeadingChange(-1)}
            onPush={() => setControlsState({ headingMode: "MANAGED" })}
            onPull={() => setControlsState({ headingMode: "SELECTED" })}
            isManaged={controlsState.headingMode === "MANAGED"}
            labels={["HDG", "TRK", "LAT"]}
          />
          <FCUModeButton
            label="LOC"
            isActive={controlsState.locActive}
            onClick={() => toggleAutopilot("LOC")}
            className="mt-8 w-24 h-14"
          />
        </div>

        {/* Center Section: AP & A/THR */}
        <div className="flex flex-col items-center justify-center h-full gap-6 pt-10">
          <div className="flex gap-3">
            <FCUModeButton
              label="AP 1"
              isActive={controlsState.ap1Active}
              onClick={() => toggleAutopilot("AP1")}
              className="w-16"
            />
            <FCUModeButton
              label="AP 2"
              isActive={controlsState.ap2Active}
              onClick={() => toggleAutopilot("AP2")}
              className="w-16"
            />
          </div>
          <FCUModeButton
            label="A/THR"
            isActive={controlsState.athrActive}
            onClick={() => toggleAutopilot("ATHR")}
            className="w-24"
          />
          <div className="mt-4 text-[9px] text-display-white/10 font-fcu tracking-[0.3em] font-black uppercase pointer-events-none select-none">
            Flight Control Unit
          </div>
        </div>

        {/* ALT Section */}
        <div className="flex flex-col items-center justify-between h-full py-1 border-r border-white/5 px-6">
          <div className="relative">
            <FCUKnob
              value={controlsState.selectedAltitude}
              onIncrement={() => handleAltitudeChange(1)}
              onDecrement={() => handleAltitudeChange(-1)}
              onPush={() => setControlsState({ altitudeMode: "MANAGED" })}
              onPull={() => setControlsState({ altitudeMode: "SELECTED" })}
              isManaged={controlsState.altitudeMode === "MANAGED"}
              labels={["ALT", "LVL/CH"]}
            />
            
            {/* Alt Inc Toggle 100/1000 - Professional Hardware Style */}
            <div className="absolute -right-12 top-24 flex flex-col items-center scale-75">
               <span className="text-[8px] text-display-white/40 mb-2 font-black font-fcu tracking-widest">100 / 1000</span>
               <div className="relative w-12 h-6 bg-[#111] rounded-full border border-white/10 shadow-inner flex items-center px-1">
                 <button 
                  className={cn(
                    "w-full h-full absolute inset-0 cursor-pointer z-20 opacity-0"
                  )}
                  onClick={() => setControlsState({ altitudeIncrement: controlsState.altitudeIncrement === 100 ? 1000 : 100 })}
                />
                <div className={cn(
                  "w-4 h-4 rounded-full bg-gradient-to-b from-gray-400 to-gray-600 shadow-md border border-black/20 transition-all duration-200",
                  controlsState.altitudeIncrement === 1000 ? "translate-x-5" : "translate-x-0"
                )} />
               </div>
            </div>
          </div>
          <div className="flex gap-3 items-center mt-8">
            <FCUModeButton
              label="EXPED"
              isActive={controlsState.expedActive}
              onClick={() => setControlsState({ expedActive: !controlsState.expedActive })}
              className="w-16 h-12"
            />
            <FCUModeButton
              label="METRIC"
              isActive={controlsState.showMetricAlt}
              onClick={() => setControlsState({ showMetricAlt: !controlsState.showMetricAlt })}
              className="w-16 h-12"
            />
          </div>
        </div>

        {/* V/S Section */}
        <div className="flex flex-col items-center justify-between h-full py-1 pl-6">
          <div className="flex flex-col items-center gap-6">
             <FCUDisplay
              value={controlsState.verticalSpeed >= 0 ? `+${controlsState.verticalSpeed}` : controlsState.verticalSpeed}
              isManaged={controlsState.verticalSpeed === 0}
              labels={["V/S", "FPA"]}
              unit="fpm"
            />
            
            {/* V/S Vertical Wheel (Realistic Hardware Style) */}
            <div className="flex flex-col items-center mt-2 scale-110">
              <div className="relative group">
                <div className="w-14 h-24 bg-[#111] border-2 border-[#333] rounded-lg shadow-2xl relative overflow-hidden flex flex-col justify-between p-1">
                  <button 
                    className="h-[30%] w-full bg-[#222] hover:bg-display-cyan/20 rounded flex items-center justify-center transition-colors"
                    onClick={() => handleVerticalSpeedChange(1)}
                  >
                    <ChevronUp className="w-4 h-4 text-display-white/40" />
                  </button>
                  
                  {/* The Wheel Texture */}
                  <div className="flex-1 my-1 relative overflow-hidden bg-gradient-to-b from-gray-950 via-gray-800 to-gray-950 flex flex-col justify-center items-center">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-full h-px bg-white/10 my-1" />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
                  </div>

                  <button 
                    className="h-[30%] w-full bg-[#222] hover:bg-display-cyan/20 rounded flex items-center justify-center transition-colors"
                    onClick={() => handleVerticalSpeedChange(-1)}
                  >
                    <ChevronDown className="w-4 h-4 text-display-white/40" />
                  </button>
                </div>
                
                {/* UP/DN Side Labels */}
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 opacity-30 font-bold">
                  <span className="text-[8px] tracking-tighter">UP</span>
                  <div className="w-px h-12 bg-white/20" />
                  <span className="text-[8px] tracking-tighter">DN</span>
                </div>
              </div>
            </div>
          </div>
          <FCUModeButton
            label="APPR"
            isActive={controlsState.apprArmed}
            onClick={() => toggleAutopilot("APPR")}
            className="mt-8 w-24 h-14"
          />
        </div>

      </div>
    </div>
  );
};

export default FCU;
