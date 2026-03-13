
import React from "react";
import { Button } from "@/components/ui/button";

interface NavSettingsProps {
  className?: string;
}

const NavSettings: React.FC<NavSettingsProps> = ({ className }) => {
  const navButtons = [
    { id: "cstr", label: "CSTR" },
    { id: "wpt", label: "WPT" },
    { id: "vor_d", label: "VOR.D" },
    { id: "ndb", label: "NDB" },
    { id: "arpt", label: "ARPT" },
  ];

  const displayModes = ["ROSE", "NAV", "ARC", "PLAN"];
  const [currentMode, setCurrentMode] = React.useState("ARC");

  return (
    <div className={`flex flex-col ${className}`}>
      <div className="grid grid-cols-5 gap-1 mb-2">
        {navButtons.map((button) => (
          <Button
            key={button.id}
            variant="outline"
            size="sm"
            className="bg-black text-white border-gray-700 hover:bg-gray-800 p-1 h-7 text-xs"
          >
            {button.label}
          </Button>
        ))}
      </div>
      
      <div className="flex justify-center mb-4">
        <div className="relative">
          <div className="w-28 h-28 bg-gray-800 rounded-full relative border-2 border-gray-700 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
              {displayModes.map((mode, index) => (
                <div 
                  key={mode}
                  className="absolute text-xs text-white"
                  style={{
                    top: index === 0 ? '15%' : index === 2 ? '85%' : '50%',
                    left: index === 3 ? '15%' : index === 1 ? '85%' : '50%',
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  {mode}
                </div>
              ))}
            </div>
            
            <div 
              className="w-16 h-4 bg-gray-700 absolute"
              style={{
                transform: `rotate(${
                  currentMode === "ROSE" ? 0 :
                  currentMode === "NAV" ? 90 :
                  currentMode === "ARC" ? 180 :
                  currentMode === "PLAN" ? 270 : 0
                }deg)`
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
          
          <button 
            className="absolute left-[70%] top-1/2 transform -translate-y-1/2 text-xs text-white bg-gray-700 rounded-sm px-1"
            onClick={() => setCurrentMode("NAV")}
          >
            VOR
          </button>
          
          <button 
            className="absolute right-[70%] top-1/2 transform -translate-y-1/2 text-xs text-white bg-gray-700 rounded-sm px-1"
            onClick={() => setCurrentMode("PLAN")}
          >
            VOR
          </button>
          
          <div className="absolute top-[75%] left-1/2 transform -translate-x-1/2 text-center">
            <button className="text-xs text-white bg-gray-700 rounded-sm px-2 py-1" onClick={() => setCurrentMode("ARC")}>
              OFF
            </button>
          </div>
          
          <div className="absolute top-[25%] left-1/2 transform -translate-x-1/2 text-center">
            <button className="text-xs text-white bg-gray-700 rounded-sm px-2 py-1" onClick={() => setCurrentMode("ROSE")}>
              OFF
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center">
        <div className="bg-gray-800 rounded-full p-2 flex items-center justify-center w-16 h-16 border-2 border-gray-700">
          <div className="text-center">
            <div className="text-[8px] text-gray-400">PULL</div>
            <div className="text-xs text-white font-semibold">STD</div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center gap-8 mt-2">
        <div className="text-center">
          <Button
            variant="outline"
            size="sm"
            className="bg-black text-white border-gray-700 hover:bg-gray-800 p-1 h-7 text-xs mb-1"
          >
            FD
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="bg-black text-white border-gray-700 hover:bg-gray-800 p-1 h-7 text-xs"
          >
            LS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NavSettings;
