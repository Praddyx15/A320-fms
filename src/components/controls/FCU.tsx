import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PlusCircle, MinusCircle } from "lucide-react";
import { useStore } from "@/state/store";

interface FCUProps {
  className?: string;
}

// Airbus FCU Digital Display Component
const FCUDisplay = ({
  value,
  isManaged = false,
  label,
  unit = "",
  size = "medium"
}: {
  value: string | number;
  isManaged?: boolean;
  label?: string;
  unit?: string;
  size?: "small" | "medium" | "large";
}) => {
  const displayValue = isManaged ? "---" : value;

  return (
    <div className="relative flex flex-col items-center">
      {label && (
        <div className="text-[9px] text-display-white/60 mb-1 font-fcu tracking-wider">
          {label}
        </div>
      )}
      <div className={cn(
        "relative bg-fcu-display border border-fcu-button rounded-sm flex items-center justify-center",
        "shadow-inner",
        size === "small" ? "h-7 px-2" : size === "large" ? "h-12 px-4" : "h-9 px-3",
      )}>
        <div className={cn(
          "font-fcu tabular-nums tracking-widest",
          size === "small" ? "text-sm" : size === "large" ? "text-2xl" : "text-lg",
          isManaged ? "text-display-cyan display-glow-cyan" : "text-fcu-text display-glow-amber"
        )}>
          {displayValue}{unit && <span className="text-[0.7em] ml-0.5">{unit}</span>}
        </div>
      </div>
      {isManaged && (
        <div className="absolute -bottom-4 text-[8px] text-display-cyan font-fcu">
          ●
        </div>
      )}
    </div>
  );
};

// Airbus FCU Knob with Push/Pull Zones
const FCUKnob = ({
  value,
  onIncrement,
  onDecrement,
  onPush,
  onPull,
  isManaged = false,
  label,
  unit = ""
}: {
  value: number | string;
  onIncrement: () => void;
  onDecrement: () => void;
  onPush?: () => void;
  onPull?: () => void;
  isManaged?: boolean;
  label?: string;
  unit?: string;
}) => (
  <div className="flex flex-col items-center gap-2 group">
    <FCUDisplay
      value={value}
      isManaged={isManaged}
      label={label}
      unit={unit}
    />

    <div className="flex items-center gap-1">
      <button
        className="bg-fcu-button hover:bg-fcu-button/80 w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-md active:shadow-inner text-display-white/50 hover:text-display-white"
        onClick={onDecrement}
        aria-label="Decrement"
      >
        <MinusCircle className="w-4 h-4" />
      </button>

      <div className="relative w-12 h-12 flex items-center justify-center">
        {/* Main Knob Body */}
        <div className={cn(
          "w-10 h-10 rounded-full border-2 transition-all shadow-md relative overflow-hidden z-10 pointer-events-none",
          isManaged
            ? "border-display-cyan bg-cockpit-panel"
            : "border-fcu-text bg-fcu-button"
        )}>
          <div className={cn(
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full",
            isManaged ? "bg-display-cyan" : "bg-fcu-text"
          )}></div>
          {/* Knob Textures */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="absolute w-px h-4 bg-black" style={{ transform: `rotate(${i * 45}deg)` }} />
            ))}
          </div>
        </div>

        {/* PUSH ZONE (Top Overlay) */}
        {onPush && (
          <button
            className="absolute top-[-10px] w-full h-[60%] z-20 flex justify-center items-start pt-0 opacity-0 hover:opacity-100 transition-opacity"
            onClick={onPush}
            title="PUSH for MANAGED"
          >
            <div className="bg-display-cyan/20 text-display-cyan text-[9px] font-bold px-1 rounded-t-sm backdrop-blur-sm border-t border-display-cyan">
              PUSH
            </div>
          </button>
        )}

        {/* PULL ZONE (Bottom Overlay) */}
        {onPull && (
          <button
            className="absolute bottom-[-10px] w-full h-[60%] z-20 flex justify-center items-end pb-0 opacity-0 hover:opacity-100 transition-opacity"
            onClick={onPull}
            title="PULL for SELECTED"
          >
            <div className="bg-display-amber/20 text-display-amber text-[9px] font-bold px-1 rounded-b-sm backdrop-blur-sm border-b border-display-amber">
              PULL
            </div>
          </button>
        )}
      </div>

      <button
        className="bg-fcu-button hover:bg-fcu-button/80 w-7 h-7 rounded-full flex items-center justify-center transition-all shadow-md active:shadow-inner text-display-white/50 hover:text-display-white"
        onClick={onIncrement}
        aria-label="Increment"
      >
        <PlusCircle className="w-4 h-4" />
      </button>
    </div>
  </div>
);

// Airbus FCU Mode Button
const FCUModeButton = ({
  label,
  isActive,
  onClick
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) => (
  <button
    className={cn(
      "px-4 py-2 rounded-sm text-xs font-bold font-fcu tracking-wider transition-all",
      "border shadow-md relative overflow-hidden",
      isActive
        ? "bg-display-green border-display-green/50 text-black shadow-lg"
        : "bg-fcu-button border-fcu-button/50 text-display-white/70 hover:bg-fcu-button/80 hover:text-display-white"
    )}
    onClick={onClick}
    aria-label={label}
  >
    {label}
    {isActive && (
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
    )}
  </button>
);

const FCU: React.FC<FCUProps> = ({ className }) => {
  const { controlsState, setControlsState, efisSettings, setEfisSettings } = useStore();

  const handleSpeedChange = (increment: number) => {
    const newSpeed = controlsState.selectedSpeed + increment;
    setControlsState({
      selectedSpeed: Math.max(100, Math.min(400, newSpeed)),
    });
  };

  const handleHeadingChange = (increment: number) => {
    const newHeading = (controlsState.selectedHeading + increment + 360) % 360;
    setControlsState({
      selectedHeading: newHeading,
    });
  };

  const handleAltitudeChange = (increment: number) => {
    const newAltitude = Math.max(0, controlsState.selectedAltitude + increment);
    setControlsState({
      selectedAltitude: newAltitude,
    });
  };

  const handleVerticalSpeedChange = (increment: number) => {
    const newVS = Math.max(-8000, Math.min(6000, controlsState.verticalSpeed + increment));
    setControlsState({ verticalSpeed: newVS });
  };

  const handleQNHChange = (increment: number) => {
    const newQNH = Math.max(900, Math.min(1100, efisSettings.qnh + increment));
    setEfisSettings({ qnh: newQNH });
  };

  const toggleAutopilot = (system: "AP1" | "AP2" | "ATHR" | "APPR" | "LOC" | "FD") => {
    switch (system) {
      case "AP1":
        setControlsState({ ap1Active: !controlsState.ap1Active });
        break;
      case "AP2":
        setControlsState({ ap2Active: !controlsState.ap2Active });
        break;
      case "ATHR":
        setControlsState({ athrActive: !controlsState.athrActive });
        break;
      case "APPR":
        setControlsState({ apprArmed: !controlsState.apprArmed });
        break;
      case "LOC":
        setControlsState({ locActive: !controlsState.locActive });
        break;
      case "FD":
        setControlsState({ fdActive: !controlsState.fdActive });
        break;
    }
  };

  return (
    <div className={cn(
      "panel-surface border-2 border-cockpit-bezel rounded-md overflow-hidden",
      className
    )}>
      <div className="bg-fcu-background p-4">
        {/* Top Row: Autopilot and Mode Buttons */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-fcu-button">
          {/* Left: AP Buttons */}
          <div className="flex gap-3">
            <FCUModeButton
              label="AP 1"
              isActive={controlsState.ap1Active}
              onClick={() => toggleAutopilot("AP1")}
            />
            <FCUModeButton
              label="AP 2"
              isActive={controlsState.ap2Active}
              onClick={() => toggleAutopilot("AP2")}
            />
          </div>

          {/* Center: Flight Director and A/THR */}
          <div className="flex gap-3">
            <FCUModeButton
              label="F/D"
              isActive={controlsState.fdActive}
              onClick={() => toggleAutopilot("FD")}
            />
            <FCUModeButton
              label="A/THR"
              isActive={controlsState.athrActive}
              onClick={() => toggleAutopilot("ATHR")}
            />
          </div>

          {/* Right: Approach Buttons */}
          <div className="flex gap-3">
            <FCUModeButton
              label="LOC"
              isActive={controlsState.locActive}
              onClick={() => toggleAutopilot("LOC")}
            />
            <FCUModeButton
              label="APPR"
              isActive={controlsState.apprArmed}
              onClick={() => toggleAutopilot("APPR")}
            />
          </div>
        </div>

        {/* Main Row: Speed, Heading, Altitude, V/S Controls */}
        <div className="grid grid-cols-4 gap-8 px-4">
          {/* SPD Knob */}
          <div className="flex flex-col items-center">
            <FCUKnob
              value={controlsState.selectedSpeed}
              onIncrement={() => handleSpeedChange(1)}
              onDecrement={() => handleSpeedChange(-1)}
              onPush={() => setControlsState({ speedMode: "MANAGED" })}
              onPull={() => setControlsState({ speedMode: "SELECTED" })}
              isManaged={controlsState.speedMode === "MANAGED"}
              label="SPD"
              unit="KT"
            />
          </div>

          {/* HDG/TRK Knob */}
          <div className="flex flex-col items-center">
            <FCUKnob
              value={controlsState.selectedHeading.toString().padStart(3, '0')}
              onIncrement={() => handleHeadingChange(1)}
              onDecrement={() => handleHeadingChange(-1)}
              onPush={() => setControlsState({ headingMode: "MANAGED" })}
              onPull={() => setControlsState({ headingMode: "SELECTED" })}
              isManaged={controlsState.headingMode === "MANAGED"}
              label="HDG"
              unit="°"
            />
          </div>

          {/* ALT Knob */}
          <div className="flex flex-col items-center">
            <FCUKnob
              value={controlsState.selectedAltitude}
              onIncrement={() => handleAltitudeChange(100)}
              onDecrement={() => handleAltitudeChange(-100)}
              onPush={() => setControlsState({ altitudeMode: "MANAGED" })}
              onPull={() => setControlsState({ altitudeMode: "SELECTED" })}
              isManaged={controlsState.altitudeMode === "MANAGED"}
              label="ALT"
              unit="FT"
            />
          </div>

          {/* V/S Knob */}
          <div className="flex flex-col items-center">
            <FCUKnob
              value={controlsState.verticalSpeed >= 0 ? `+${controlsState.verticalSpeed}` : controlsState.verticalSpeed}
              onIncrement={() => handleVerticalSpeedChange(100)}
              onDecrement={() => handleVerticalSpeedChange(-100)}
              onPush={() => setControlsState({ verticalSpeed: 0 })}
              onPull={() => {/* Engage V/S Mode logic if needed */ }}
              isManaged={controlsState.verticalSpeed === 0}
              label="V/S"
              unit="FPM"
            />
          </div>
        </div>

        {/* Bottom: Additional Displays (Baro/QNH) */}
        <div className="grid grid-cols-2 gap-8 mt-6 pt-4 border-t border-fcu-button px-4">

          {/* QNH Controller - Replacing static display */}
          <div className="flex items-center justify-start ml-4">
            <div className="mr-3 flex flex-col items-center">
              <span className="text-[9px] text-display-white/60 font-fcu mb-1">BARO</span>
              <div className="flex items-center bg-gray-900 rounded border border-gray-700 p-0.5">
                <button className="text-[10px] text-cyan-400 font-bold px-1 hover:text-white">hPa</button>
                <div className="h-3 w-px bg-gray-700 mx-0.5"></div>
                <button className="text-[10px] text-gray-500 font-bold px-1 hover:text-white">inHg</button>
              </div>
            </div>

            <FCUKnob
              value={efisSettings.qnh}
              onIncrement={() => handleQNHChange(1)}
              onDecrement={() => handleQNHChange(-1)}
              onPush={() => setEfisSettings({ qnh: 1013 })}
              onPull={() => {/* Manual mode */ }}
              isManaged={false}
              label="QNH"
            />
          </div>

          <div className="flex items-center justify-end text-[10px] text-display-white/40 font-fcu">
            AIRBUS A320neo FCU
          </div>
        </div>
      </div>
    </div>
  );
};

export default FCU;
