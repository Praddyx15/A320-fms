import React from "react";
import { Toggle } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";
import { useFMSStore, FlightMode } from "@/state/store";

const modes: { id: FlightMode; label: string }[] = [
  { id: "pre", label: "PRE" },
  { id: "t_o", label: "T/O" },
  { id: "clb", label: "CLB" },
  { id: "crz", label: "CRZ" },
  { id: "des", label: "DES" },
  { id: "app", label: "APP" },
  { id: "g_a", label: "G/A" },
  { id: "done", label: "DONE" },
];

export const ModeSelector: React.FC = () => {
  const { flightMode, setFlightMode } = useFMSStore();

  return (
    <div className="flex flex-col gap-1">
      {modes.map((mode) => (
        <Toggle
          key={mode.id}
          pressed={flightMode === mode.id}
          onPressedChange={() => setFlightMode(mode.id)}
          className={cn(
            "w-full p-1 h-12 text-sm transition-smooth",
            flightMode === mode.id
              ? "bg-green-800 text-white"
              : "bg-gray-800 text-gray-300 hover:bg-gray-700"
          )}
          aria-label={`Select ${mode.label} flight mode`}
        >
          {mode.label}
        </Toggle>
      ))}
    </div>
  );
};
