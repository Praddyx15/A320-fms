import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  RotateCcw, RotateCw, ArrowUp, ArrowDown, 
  ArrowLeft, ArrowRight, ChevronUp, ChevronDown,
  Check, X, PlusCircle, MinusCircle
} from "lucide-react";

interface FCUProps {
  className?: string;
  onModeChange?: (mode: string, value: number | string) => void;
}

const FCU: React.FC<FCUProps> = ({ className, onModeChange }) => {
  const [speed, setSpeed] = useState(280);
  const [heading, setHeading] = useState(284);
  const [altitude, setAltitude] = useState(32000);
  const [verticalSpeed, setVerticalSpeed] = useState(0);
  const [speedMode, setSpeedMode] = useState("MANAGED"); // MANAGED or SELECTED
  const [headingMode, setHeadingMode] = useState("MANAGED");
  const [altitudeMode, setAltitudeMode] = useState("MANAGED");
  const [ap1Engaged, setAp1Engaged] = useState(true);
  const [ap2Engaged, setAp2Engaged] = useState(false);
  const [athrEngaged, setAthrEngaged] = useState(true);
  const [apprMode, setApprMode] = useState(false);
  const [locMode, setLocMode] = useState(false);
  const [fdMode, setFdMode] = useState(true);
  const [ils, setIls] = useState(true);
  const [metric, setMetric] = useState(false);
  const [mach, setMach] = useState(false);
  
  const handleSpeedChange = (increment: number) => {
    setSpeed(prev => {
      const newValue = prev + increment;
      if (onModeChange) onModeChange("SPD", newValue);
      return newValue;
    });
    setSpeedMode("SELECTED");
  };
  
  const handleHeadingChange = (increment: number) => {
    setHeading(prev => {
      const newValue = (prev + increment + 360) % 360;
      if (onModeChange) onModeChange("HDG", newValue);
      return newValue;
    });
    setHeadingMode("SELECTED");
  };
  
  const handleAltitudeChange = (increment: number) => {
    setAltitude(prev => {
      const newValue = Math.max(0, prev + increment);
      if (onModeChange) onModeChange("ALT", newValue);
      return newValue;
    });
    setAltitudeMode("SELECTED");
  };
  
  const handleVerticalSpeedChange = (increment: number) => {
    setVerticalSpeed(prev => {
      const newValue = Math.max(-8000, Math.min(6000, prev + increment));
      if (onModeChange) onModeChange("V/S", newValue);
      return newValue;
    });
  };
  
  const toggleMode = (mode: "SPD" | "HDG" | "ALT") => {
    switch (mode) {
      case "SPD":
        setSpeedMode(prev => prev === "MANAGED" ? "SELECTED" : "MANAGED");
        if (onModeChange) onModeChange("SPD_MODE", speedMode === "MANAGED" ? "SELECTED" : "MANAGED");
        break;
      case "HDG":
        setHeadingMode(prev => prev === "MANAGED" ? "SELECTED" : "MANAGED");
        if (onModeChange) onModeChange("HDG_MODE", headingMode === "MANAGED" ? "SELECTED" : "MANAGED");
        break;
      case "ALT":
        setAltitudeMode(prev => prev === "MANAGED" ? "SELECTED" : "MANAGED");
        if (onModeChange) onModeChange("ALT_MODE", altitudeMode === "MANAGED" ? "SELECTED" : "MANAGED");
        break;
    }
  };
  
  const toggleAutopilot = (system: "AP1" | "AP2" | "ATHR" | "APPR" | "LOC") => {
    switch (system) {
      case "AP1":
        setAp1Engaged(prev => !prev);
        if (onModeChange) onModeChange("AP1", !ap1Engaged ? 1 : 0);
        break;
      case "AP2":
        setAp2Engaged(prev => !prev);
        if (onModeChange) onModeChange("AP2", !ap2Engaged ? 1 : 0);
        break;
      case "ATHR":
        setAthrEngaged(prev => !prev);
        if (onModeChange) onModeChange("ATHR", !athrEngaged ? 1 : 0);
        break;
      case "APPR":
        setApprMode(prev => !prev);
        if (onModeChange) onModeChange("APPR", !apprMode ? 1 : 0);
        break;
      case "LOC":
        setLocMode(prev => !prev);
        if (onModeChange) onModeChange("LOC", !locMode ? 1 : 0);
        break;
    }
  };

  const DigitalDisplay = ({ 
    value, 
    isManaged = false,
    isPulled = false,
    label,
    isActive = true,
    unit = "",
    size = "medium"
  }: { 
    value: string | number;
    isManaged?: boolean;
    isPulled?: boolean;
    label?: string;
    isActive?: boolean;
    unit?: string;
    size?: "small" | "medium" | "large";
  }) => {
    const displayValue = isManaged ? "---" : value;
    
    return (
      <div className={cn(
        "relative border border-gray-600 rounded px-1 bg-black flex items-center justify-center",
        size === "small" ? "h-6" : size === "large" ? "h-10" : "h-8",
        isActive ? "text-yellow-400" : "text-gray-500"
      )}>
        <div className={cn(
          "font-mono",
          size === "small" ? "text-xs" : size === "large" ? "text-lg" : "text-sm",
          isPulled ? "border-b-2 border-white" : ""
        )}>
          {displayValue}{unit}
        </div>
        {label && (
          <div className="absolute -top-3 left-2 bg-gray-900 text-gray-400 text-[8px] px-1">
            {label}
          </div>
        )}
        {isManaged && (
          <div className="absolute -bottom-3 left-2 text-[8px] text-cyan-400 bg-gray-900 px-1">
            MANAGED
          </div>
        )}
      </div>
    );
  };

  const DisplayWithKnob = ({
    value,
    onIncrement,
    onDecrement,
    onPushPull,
    isManaged = false,
    isPulled = false,
    label,
    unit = "",
    isActive = true
  }: {
    value: number | string;
    onIncrement: () => void;
    onDecrement: () => void;
    onPushPull: () => void;
    isManaged?: boolean;
    isPulled?: boolean;
    label?: string;
    unit?: string;
    isActive?: boolean;
  }) => (
    <div className="flex flex-col items-center gap-1">
      <DigitalDisplay 
        value={value} 
        isManaged={isManaged} 
        isPulled={isPulled}
        label={label}
        unit={unit}
        isActive={isActive}
      />
      
      <div className="flex items-center">
        <button 
          className="bg-gray-700 hover:bg-gray-600 w-6 h-6 rounded-full flex items-center justify-center"
          onClick={onDecrement}
        >
          <MinusCircle className="w-4 h-4 text-white" />
        </button>
        
        <button 
          className={cn(
            "mx-1 w-8 h-8 rounded-full border-2 flex items-center justify-center",
            isPulled 
              ? "border-yellow-400 bg-gray-800" 
              : "border-gray-600 bg-gray-700 hover:border-gray-400"
          )}
          onClick={onPushPull}
        >
          <div className="w-2 h-2 rounded-full bg-gray-400"></div>
        </button>
        
        <button 
          className="bg-gray-700 hover:bg-gray-600 w-6 h-6 rounded-full flex items-center justify-center"
          onClick={onIncrement}
        >
          <PlusCircle className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );

  const ModeButton = ({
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
        "px-2 py-1 rounded text-xs font-medium",
        isActive ? "bg-green-600 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"
      )}
      onClick={onClick}
    >
      {label}
    </button>
  );

  return (
    <div className={cn("bg-gray-900 border-2 border-gray-700 p-4 rounded-md", className)}>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between">
          <div className="flex gap-2">
            <ModeButton 
              label="AP1" 
              isActive={ap1Engaged} 
              onClick={() => toggleAutopilot("AP1")} 
            />
            <ModeButton 
              label="AP2" 
              isActive={ap2Engaged} 
              onClick={() => toggleAutopilot("AP2")} 
            />
          </div>
          
          <div className="flex gap-2">
            <ModeButton 
              label="FD" 
              isActive={fdMode} 
              onClick={() => setFdMode(!fdMode)} 
            />
            <ModeButton 
              label="A/THR" 
              isActive={athrEngaged} 
              onClick={() => toggleAutopilot("ATHR")} 
            />
          </div>
          
          <div className="flex gap-2">
            <ModeButton 
              label="LOC" 
              isActive={locMode} 
              onClick={() => toggleAutopilot("LOC")} 
            />
            <ModeButton 
              label="APPR" 
              isActive={apprMode} 
              onClick={() => toggleAutopilot("APPR")} 
            />
          </div>
          
          <div className="flex gap-2">
            <ModeButton 
              label="EXPED" 
              isActive={false} 
              onClick={() => {}} 
            />
            <ModeButton 
              label="METRIC" 
              isActive={metric} 
              onClick={() => setMetric(!metric)} 
            />
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-4">
          <div className="flex flex-col items-center gap-2">
            <div className="text-center text-xs text-gray-400 mb-1">SPD/MACH</div>
            <div className="flex items-center gap-2">
              <ModeButton 
                label="MACH" 
                isActive={mach} 
                onClick={() => setMach(!mach)} 
              />
              <DisplayWithKnob
                value={mach ? (speed / 1000).toFixed(2) : speed}
                onIncrement={() => handleSpeedChange(5)}
                onDecrement={() => handleSpeedChange(-5)}
                onPushPull={() => toggleMode("SPD")}
                isManaged={speedMode === "MANAGED"}
                isPulled={speedMode === "SELECTED"}
                unit={mach ? "" : "KT"}
                isActive={true}
              />
            </div>
            
            <div className="flex gap-1 mt-1">
              <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                100
              </button>
              <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                SPD SEL
              </button>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="text-center text-xs text-gray-400 mb-1">HDG/TRK</div>
            <DisplayWithKnob
              value={heading}
              onIncrement={() => handleHeadingChange(5)}
              onDecrement={() => handleHeadingChange(-5)}
              onPushPull={() => toggleMode("HDG")}
              isManaged={headingMode === "MANAGED"}
              isPulled={headingMode === "SELECTED"}
              unit="°"
              isActive={true}
            />
            
            <div className="flex gap-1 mt-1">
              <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                LS
              </button>
              <ModeButton 
                label="ILS" 
                isActive={ils} 
                onClick={() => setIls(!ils)} 
              />
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="text-center text-xs text-gray-400 mb-1">ALT</div>
            <DisplayWithKnob
              value={altitude}
              onIncrement={() => handleAltitudeChange(1000)}
              onDecrement={() => handleAltitudeChange(-1000)}
              onPushPull={() => toggleMode("ALT")}
              isManaged={altitudeMode === "MANAGED"}
              isPulled={altitudeMode === "SELECTED"}
              isActive={true}
              unit="FT"
            />
            
            <div className="flex gap-1 mt-1">
              <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                LVL/CH
              </button>
              <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                ALT SEL
              </button>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="text-center text-xs text-gray-400 mb-1">V/S - FPA</div>
            <DisplayWithKnob
              value={verticalSpeed >= 0 ? `+${verticalSpeed}` : verticalSpeed}
              onIncrement={() => handleVerticalSpeedChange(500)}
              onDecrement={() => handleVerticalSpeedChange(-500)}
              onPushPull={() => {}}
              isManaged={false}
              isPulled={verticalSpeed !== 0}
              isActive={verticalSpeed !== 0}
              unit="FT/M"
            />
            
            <div className="flex gap-1 mt-1">
              <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                V/S
              </button>
              <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded">
                FPA
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex justify-between">
          <DigitalDisplay 
            value="NAV" 
            size="small"
            isActive={true}
          />
          
          <DigitalDisplay 
            value="250/10000" 
            size="small"
            label="CLB SPD/ALT"
            isActive={true}
          />
          
          <DigitalDisplay 
            value="M0.78/FL350" 
            size="small"
            label="CRZ SPD/ALT"
            isActive={true}
          />
          
          <DigitalDisplay 
            value="GS 456KT" 
            size="small"
            isActive={true}
          />
        </div>
      </div>
    </div>
  );
};

export default FCU;
