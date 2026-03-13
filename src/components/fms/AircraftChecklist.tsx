
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Check, AlertTriangle, List, CheckSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChecklistItem {
  id: string;
  item: string;
  response: string;
  completed: boolean;
  critical?: boolean;
}

interface ChecklistGroup {
  title: string;
  items: ChecklistItem[];
  completed: boolean;
}

interface AircraftChecklistProps {
  className?: string;
  flightPhase?: string;
  onChecklistComplete?: (phase: string, complete: boolean) => void;
}

const AircraftChecklist: React.FC<AircraftChecklistProps> = ({ 
  className,
  flightPhase = "preflight",
  onChecklistComplete
}) => {
  // Predefined checklists for different flight phases
  const [checklists, setChecklists] = useState<Record<string, ChecklistGroup[]>>({
    preflight: [
      {
        title: "COCKPIT PREPARATION",
        completed: false,
        items: [
          { id: "pre1", item: "PARKING BRAKE", response: "ON", completed: false },
          { id: "pre2", item: "NAV & DISPLAY SWITCHES", response: "NORMAL", completed: false },
          { id: "pre3", item: "OXYGEN", response: "TESTED & ON", completed: false, critical: true },
          { id: "pre4", item: "BARO REF", response: "SET", completed: false },
          { id: "pre5", item: "EFIS SWITCHING", response: "NORMAL", completed: false },
          { id: "pre6", item: "FUEL QUANTITY", response: "_______ KG", completed: false, critical: true },
          { id: "pre7", item: "MCDU", response: "SET", completed: false }
        ]
      },
      {
        title: "BEFORE PUSHBACK",
        completed: false,
        items: [
          { id: "pb1", item: "PARKING BRAKE", response: "ON", completed: false },
          { id: "pb2", item: "WINDOWS & DOORS", response: "CLOSED", completed: false, critical: true },
          { id: "pb3", item: "BEACON", response: "ON", completed: false },
          { id: "pb4", item: "THRUST LEVERS", response: "IDLE", completed: false },
          { id: "pb5", item: "GROUND EQUIPMENT", response: "REMOVED", completed: false }
        ]
      }
    ],
    engine_start: [
      {
        title: "ENGINE START",
        completed: false,
        items: [
          { id: "es1", item: "PARKING BRAKE", response: "ON", completed: false },
          { id: "es2", item: "ENGINE MODE SELECTOR", response: "IGN/START", completed: false },
          { id: "es3", item: "ENGINE 1 MASTER", response: "ON", completed: false },
          { id: "es4", item: "N1, N2, EGT", response: "CHECKED", completed: false, critical: true },
          { id: "es5", item: "ENGINE 2 MASTER", response: "ON", completed: false },
          { id: "es6", item: "N1, N2, EGT", response: "CHECKED", completed: false, critical: true },
          { id: "es7", item: "ENGINE PARAMETERS", response: "NORMAL", completed: false }
        ]
      }
    ],
    taxi: [
      {
        title: "BEFORE TAXI",
        completed: false,
        items: [
          { id: "tx1", item: "FLIGHT CONTROLS", response: "CHECKED", completed: false, critical: true },
          { id: "tx2", item: "FLAPS", response: "SET ___", completed: false },
          { id: "tx3", item: "SPOILERS", response: "ARMED", completed: false },
          { id: "tx4", item: "RUDDER TRIM", response: "ZERO", completed: false },
          { id: "tx5", item: "TAKE-OFF DATA", response: "CONFIRMED", completed: false, critical: true },
          { id: "tx6", item: "ANTI-ICE", response: "AS REQUIRED", completed: false }
        ]
      }
    ],
    takeoff: [
      {
        title: "BEFORE TAKEOFF",
        completed: false,
        items: [
          { id: "to1", item: "CABIN", response: "SECURED", completed: false, critical: true },
          { id: "to2", item: "CONFIG", response: "CHECKED", completed: false, critical: true },
          { id: "to3", item: "T.O SPEEDS", response: "V1___ VR___ V2___", completed: false, critical: true },
          { id: "to4", item: "TO INHIBIT", response: "AUTO", completed: false },
          { id: "to5", item: "TRANSPONDER", response: "ON", completed: false }
        ]
      }
    ],
    cruise: [
      {
        title: "CRUISE",
        completed: false,
        items: [
          { id: "cr1", item: "ALTIMETER", response: "STANDARD", completed: false },
          { id: "cr2", item: "FUEL SYSTEM", response: "CHECKED", completed: false },
          { id: "cr3", item: "CABIN PRESSURE", response: "CHECKED", completed: false },
          { id: "cr4", item: "ENGINE PARAMETERS", response: "MONITORED", completed: false }
        ]
      }
    ],
    approach: [
      {
        title: "APPROACH",
        completed: false,
        items: [
          { id: "ap1", item: "BRIEFING", response: "COMPLETED", completed: false, critical: true },
          { id: "ap2", item: "ECAM STATUS", response: "CHECKED", completed: false },
          { id: "ap3", item: "AUTO BRAKE", response: "AS REQUIRED", completed: false },
          { id: "ap4", item: "QNH", response: "SET ____", completed: false, critical: true },
          { id: "ap5", item: "APPROACH SPEED", response: "CHECKED", completed: false, critical: true },
          { id: "ap6", item: "LANDING ELEVATION", response: "CHECKED", completed: false }
        ]
      }
    ],
    landing: [
      {
        title: "LANDING",
        completed: false,
        items: [
          { id: "la1", item: "CABIN", response: "SECURED", completed: false, critical: true },
          { id: "la2", item: "LANDING GEAR", response: "DOWN 3 GREEN", completed: false, critical: true },
          { id: "la3", item: "FLAPS", response: "FULL", completed: false, critical: true },
          { id: "la4", item: "SPOILERS", response: "ARMED", completed: false },
          { id: "la5", item: "AUTOBRAKE", response: "AS REQUIRED", completed: false }
        ]
      }
    ],
    emergencies: [
      {
        title: "ENGINE FAILURE",
        completed: false,
        items: [
          { id: "em1", item: "AFFECTED ENGINE", response: "IDENTIFY", completed: false, critical: true },
          { id: "em2", item: "THRUST LEVER", response: "IDLE", completed: false, critical: true },
          { id: "em3", item: "ENGINE MASTER", response: "OFF", completed: false, critical: true },
          { id: "em4", item: "ATC", response: "NOTIFY", completed: false },
          { id: "em5", item: "FUEL XFEED", response: "ON IF REQUIRED", completed: false },
          { id: "em6", item: "LAND ASAP", response: "INITIATE", completed: false, critical: true }
        ]
      },
      {
        title: "SMOKE/FIRE",
        completed: false,
        items: [
          { id: "sf1", item: "OXYGEN MASK", response: "ON", completed: false, critical: true },
          { id: "sf2", item: "AIR COND SMOKES", response: "ON", completed: false },
          { id: "sf3", item: "LAND ASAP", response: "INITIATE", completed: false, critical: true },
          { id: "sf4", item: "EMERGENCY DESCENT", response: "IF REQUIRED", completed: false },
          { id: "sf5", item: "ECAM ACTIONS", response: "PERFORM", completed: false, critical: true }
        ]
      }
    ]
  });
  
  // Current checklist being viewed
  const [currentPhase, setCurrentPhase] = useState(flightPhase);
  const [activeChecklistIndex, setActiveChecklistIndex] = useState(0);
  
  // Toggle item completion
  const toggleItemCompletion = (groupIndex: number, itemIndex: number) => {
    setChecklists(prev => {
      const newChecklists = { ...prev };
      const checklist = newChecklists[currentPhase];
      
      // Toggle the item
      checklist[groupIndex].items[itemIndex].completed = !checklist[groupIndex].items[itemIndex].completed;
      
      // Check if all items in the group are completed
      const allItemsCompleted = checklist[groupIndex].items.every(item => item.completed);
      checklist[groupIndex].completed = allItemsCompleted;
      
      // Check if all groups in the phase are completed
      const allGroupsCompleted = checklist.every(group => group.completed);
      if (allGroupsCompleted && onChecklistComplete) {
        onChecklistComplete(currentPhase, true);
      }
      
      return newChecklists;
    });
  };
  
  // Reset current checklist
  const resetChecklist = () => {
    setChecklists(prev => {
      const newChecklists = { ...prev };
      const checklist = newChecklists[currentPhase];
      
      checklist.forEach(group => {
        group.completed = false;
        group.items.forEach(item => {
          item.completed = false;
        });
      });
      
      if (onChecklistComplete) {
        onChecklistComplete(currentPhase, false);
      }
      
      return newChecklists;
    });
  };
  
  // Change the current phase
  const changePhase = (phase: string) => {
    setCurrentPhase(phase);
    setActiveChecklistIndex(0);
  };
  
  // Get current checklist
  const currentChecklists = checklists[currentPhase] || [];
  const currentChecklist = currentChecklists[activeChecklistIndex] || { items: [], title: "No Checklist" };
  
  // Calculate completion percentage
  const getCompletionPercentage = () => {
    const totalItems = currentChecklist.items.length;
    if (totalItems === 0) return 0;
    
    const completedItems = currentChecklist.items.filter(item => item.completed).length;
    return Math.round((completedItems / totalItems) * 100);
  };

  return (
    <div className={cn("bg-gray-900 border-2 border-gray-700 p-4 rounded-md", className)}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white text-sm font-semibold">
          <List className="w-4 h-4 inline mr-2" />
          A320neo Checklists
        </h3>
        
        <div className="flex items-center">
          <span className="text-xs text-gray-400 mr-2">
            {getCompletionPercentage()}% Complete
          </span>
          <div className="w-16 h-1.5 bg-gray-800 rounded-full">
            <div 
              className={cn(
                "h-1.5 rounded-full",
                getCompletionPercentage() === 100 ? "bg-green-500" : "bg-blue-500"
              )}
              style={{ width: `${getCompletionPercentage()}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      {/* Phase selector */}
      <ScrollArea className="h-12 mb-3">
        <div className="flex space-x-1">
          {Object.keys(checklists).map((phase) => (
            <Button
              key={phase}
              variant="outline"
              size="sm"
              className={cn(
                "text-xs py-1 px-2 h-auto capitalize whitespace-nowrap",
                currentPhase === phase 
                  ? "bg-blue-800 border-blue-500 text-white" 
                  : "bg-gray-800 border-gray-700 text-gray-300"
              )}
              onClick={() => changePhase(phase)}
            >
              {phase.replace('_', ' ')}
              {checklists[phase].every(group => group.completed) && (
                <Check className="w-3 h-3 ml-1 text-green-400" />
              )}
            </Button>
          ))}
        </div>
      </ScrollArea>
      
      {/* Checklist selector for current phase */}
      {currentChecklists.length > 1 && (
        <div className="flex space-x-1 mb-3">
          {currentChecklists.map((checklist, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className={cn(
                "text-xs py-1 px-2 h-auto flex-1",
                activeChecklistIndex === index 
                  ? "bg-blue-800 border-blue-500 text-white" 
                  : "bg-gray-800 border-gray-700 text-gray-300",
                checklist.completed && "border-green-500"
              )}
              onClick={() => setActiveChecklistIndex(index)}
            >
              {checklist.title.length > 12 
                ? `${checklist.title.substring(0, 12)}...` 
                : checklist.title}
              {checklist.completed && (
                <Check className="w-3 h-3 ml-1 text-green-400" />
              )}
            </Button>
          ))}
        </div>
      )}
      
      {/* Current checklist title */}
      <div className="bg-gray-800 py-2 px-3 rounded-t-md border-t border-x border-gray-700 flex justify-between items-center">
        <h4 className="text-white text-sm font-medium">
          {currentChecklist.title}
        </h4>
        
        <Button
          variant="outline"
          size="sm"
          className="h-6 py-0 px-2 text-[10px] bg-gray-700"
          onClick={resetChecklist}
        >
          <X className="w-3 h-3 mr-1" />
          Reset
        </Button>
      </div>
      
      {/* Checklist items */}
      <div className="border-x border-gray-700 bg-gray-900">
        <ScrollArea className="h-64">
          <div className="divide-y divide-gray-800">
            {currentChecklist.items.map((item, index) => (
              <div 
                key={item.id}
                className={cn(
                  "flex justify-between items-center py-2 px-3 hover:bg-gray-800/50 transition-colors",
                  item.completed ? "bg-gray-800/50" : ""
                )}
                onClick={() => toggleItemCompletion(activeChecklistIndex, index)}
              >
                <div className="flex items-center">
                  <CheckSquare 
                    className={cn(
                      "w-4 h-4 mr-2",
                      item.completed ? "text-green-500" : "text-gray-600"
                    )}
                  />
                  <div>
                    <div className="flex items-center">
                      <span className={cn(
                        "text-sm",
                        item.completed ? "text-gray-400" : "text-white"
                      )}>
                        {item.item}
                      </span>
                      {item.critical && !item.completed && (
                        <AlertTriangle className="w-3 h-3 ml-1 text-amber-400" />
                      )}
                    </div>
                  </div>
                </div>
                
                <div className={cn(
                  "text-sm font-mono",
                  item.completed ? "text-gray-400" : "text-green-400"
                )}>
                  {item.response}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
      
      {/* Footer */}
      <div className="bg-gray-800 py-2 px-3 rounded-b-md border-b border-x border-gray-700 flex justify-between items-center text-xs text-gray-400">
        <div>
          {currentChecklist.items.filter(item => item.completed).length} of {currentChecklist.items.length} items completed
        </div>
        
        {currentChecklist.items.filter(item => item.critical && !item.completed).length > 0 && (
          <div className="text-amber-400 flex items-center">
            <AlertTriangle className="w-3 h-3 mr-1" />
            {currentChecklist.items.filter(item => item.critical && !item.completed).length} critical items remaining
          </div>
        )}
      </div>
    </div>
  );
};

export default AircraftChecklist;
