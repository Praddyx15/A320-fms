
import React from "react";
import { Toggle } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";

interface ModeSelectorPanelProps {
  className?: string;
  currentMode: string;
  onModeChange: (mode: string) => void;
}

const ModeSelectorPanel: React.FC<ModeSelectorPanelProps> = ({ 
  className,
  currentMode,
  onModeChange
}) => {
  const modes = [
    { id: "pre", label: "PRE" },
    { id: "t_o", label: "T/O" },
    { id: "clb", label: "CLB" },
    { id: "crz", label: "CRZ" },
    { id: "des", label: "DES" },
    { id: "app", label: "APP" },
    { id: "g_a", label: "G/A" },
    { id: "done", label: "DONE" },
  ];

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {modes.map((mode) => (
        <Toggle
          key={mode.id}
          pressed={currentMode === mode.id}
          onPressedChange={() => onModeChange(mode.id)}
          className={`${
            currentMode === mode.id 
              ? "bg-green-800 text-white" 
              : "bg-gray-800 text-gray-300"
          } w-full p-1 h-12 text-sm hover:bg-gray-700`}
        >
          {mode.label}
        </Toggle>
      ))}
    </div>
  );
};

export default ModeSelectorPanel;
