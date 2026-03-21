import React from "react";
import { cn } from "@/lib/utils";
import { useStore } from "@/state/store";

interface AutopilotIndicatorProps {
  className?: string;
}

const AutopilotIndicator: React.FC<AutopilotIndicatorProps> = ({ className }) => {
  const { controlsState } = useStore();
  
  const StatusLight = ({ 
    label, 
    isActive, 
    color = "green" 
  }: { 
    label: string; 
    isActive: boolean; 
    color?: "green" | "amber" | "white"; 
  }) => {
    const colorClasses = {
      green: "bg-green-500",
      amber: "bg-amber-500",
      white: "bg-white"
    };
    
    return (
      <div className="flex items-center gap-2">
        <div className={cn(
          "w-3 h-3 rounded-full border border-gray-600",
          isActive ? colorClasses[color] : "bg-gray-800"
        )}></div>
        <span className={cn(
          "text-xs font-mono",
          isActive ? "text-white" : "text-gray-500"
        )}>
          {label}
        </span>
      </div>
    );
  };
  
  return (
    <div className={cn("bg-cockpit-panel border-2 border-cockpit-border p-4 rounded-md", className)}>
      <div className="flex flex-col gap-3">
        <h3 className="text-white text-sm font-semibold mb-2">Autopilot Status</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <StatusLight label="AP1" isActive={controlsState.ap1Active} />
          <StatusLight label="AP2" isActive={controlsState.ap2Active} />
          <StatusLight label="A/THR" isActive={controlsState.athrActive} />
          <StatusLight label="FD" isActive={controlsState.fdActive} />
          <StatusLight label="LOC" isActive={controlsState.locActive} color="white" />
          <StatusLight label="APPR" isActive={controlsState.apprArmed} color="amber" />
        </div>
        
        <div className="mt-2 pt-2 border-t border-gray-700">
          <div className="text-[10px] text-gray-400 mb-1">MODES</div>
          <div className="flex flex-col gap-1">
            <div className="text-xs text-cyan-400">
              SPD: {controlsState.speedMode}
            </div>
            <div className="text-xs text-cyan-400">
              HDG: {controlsState.headingMode}
            </div>
            <div className="text-xs text-cyan-400">
              ALT: {controlsState.altitudeMode}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutopilotIndicator;
