
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { 
  Play, Power, ChevronUp, ChevronDown, Gauge, 
  AlertTriangle, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface ThrottleQuadrantProps {
  className?: string;
  onThrottleChange?: (engine: number, value: number) => void;
  onAutothrottleToggle?: (active: boolean) => void;
}

const ThrottleQuadrant: React.FC<ThrottleQuadrantProps> = ({ 
  className,
  onThrottleChange,
  onAutothrottleToggle
}) => {
  const [engine1Throttle, setEngine1Throttle] = useState(30); // percentage 0-100
  const [engine2Throttle, setEngine2Throttle] = useState(30);
  const [autothrottleActive, setAutothrottleActive] = useState(false);
  const [throttleLock, setThrottleLock] = useState(true); // True means both throttles move together
  const [flapsPosition, setFlapsPosition] = useState(0); // 0, 1, 2, 3, Full
  const [speedBrakePosition, setSpeedBrakePosition] = useState(0); // 0-100%
  const [engineStartStatus, setEngineStartStatus] = useState([false, false]); // Engine start buttons
  
  const flapsPositions = ["0", "1", "2", "3", "FULL"];
  
  // Update both engines when locked
  useEffect(() => {
    if (throttleLock && engine1Throttle !== engine2Throttle) {
      setEngine2Throttle(engine1Throttle);
      if (onThrottleChange) {
        onThrottleChange(2, engine1Throttle);
      }
    }
  }, [engine1Throttle, throttleLock, onThrottleChange]);
  
  const handleThrottleChange = (engine: number, value: number[]) => {
    const throttleValue = value[0];
    
    if (engine === 1) {
      setEngine1Throttle(throttleValue);
      if (onThrottleChange) {
        onThrottleChange(1, throttleValue);
      }
    } else {
      setEngine2Throttle(throttleValue);
      if (onThrottleChange) {
        onThrottleChange(2, throttleValue);
      }
    }
  };
  
  const toggleAutothrottle = () => {
    const newState = !autothrottleActive;
    setAutothrottleActive(newState);
    if (onAutothrottleToggle) {
      onAutothrottleToggle(newState);
    }
  };
  
  const toggleThrottleLock = () => {
    setThrottleLock(!throttleLock);
    // If we're locking, make engine 2 match engine 1
    if (!throttleLock) {
      setEngine2Throttle(engine1Throttle);
      if (onThrottleChange) {
        onThrottleChange(2, engine1Throttle);
      }
    }
  };
  
  const changeFlaps = (increment: number) => {
    const currentIndex = flapsPositions.indexOf(flapsPositions[flapsPosition]);
    const newIndex = Math.max(0, Math.min(flapsPositions.length - 1, currentIndex + increment));
    setFlapsPosition(newIndex);
  };
  
  const handleSpeedBrakeChange = (value: number[]) => {
    setSpeedBrakePosition(value[0]);
  };
  
  const toggleEngineStart = (engineNumber: number) => {
    const newStatus = [...engineStartStatus];
    newStatus[engineNumber - 1] = !newStatus[engineNumber - 1];
    setEngineStartStatus(newStatus);
  };

  return (
    <div className={cn("bg-gray-900 border-2 border-gray-700 p-4 rounded-md", className)}>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-white text-sm font-semibold">A320neo Throttle Quadrant</h3>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className={cn(
                "text-white text-xs",
                throttleLock ? "bg-blue-700 hover:bg-blue-600" : "hover:bg-gray-800"
              )}
              onClick={toggleThrottleLock}
            >
              <ArrowRight className="w-3 h-3 mr-1" />
              {throttleLock ? "Linked" : "Split"}
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              className={cn(
                "text-white text-xs",
                autothrottleActive ? "bg-green-700 hover:bg-green-600" : "hover:bg-gray-800"
              )}
              onClick={toggleAutothrottle}
            >
              <Play className="w-3 h-3 mr-1" />
              A/THR
            </Button>
          </div>
        </div>
        
        {/* Throttle levers section */}
        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="text-white text-xs mb-1">ENG 1</div>
            
            <div className="h-40 w-16 relative">
              {/* Throttle track */}
              <div className="absolute h-full w-6 mx-auto left-0 right-0 bg-gray-800 rounded-md border border-gray-700">
                {/* Position markers */}
                <div className="absolute top-0 w-full h-0.5 bg-red-500"></div>
                <div className="absolute top-[15%] w-full h-0.5 bg-yellow-500"></div>
                <div className="absolute bottom-[10%] w-full h-0.5 bg-green-500"></div>
                <div className="absolute bottom-0 w-full h-0.5 bg-blue-500"></div>
                
                {/* Labels */}
                <div className="absolute top-1 -right-6 text-[8px] text-red-400">TO/GA</div>
                <div className="absolute top-[16%] -right-6 text-[8px] text-yellow-400">FLX/MCT</div>
                <div className="absolute bottom-[11%] -right-6 text-[8px] text-green-400">CL</div>
                <div className="absolute bottom-1 -right-6 text-[8px] text-blue-400">IDLE</div>
              </div>
              
              {/* Throttle lever */}
              <div 
                className="absolute w-14 h-10 bg-gray-700 rounded-sm border-2 border-gray-600 flex items-center justify-center cursor-grab"
                style={{ 
                  bottom: `${engine1Throttle}%`,
                  left: 0,
                  transition: autothrottleActive ? 'bottom 0.5s ease-out' : 'none'
                }}
              >
                <div className={cn(
                  "h-1.5 w-8 rounded-sm",
                  autothrottleActive ? "bg-green-500" : "bg-gray-400"
                )}></div>
              </div>
              
              {/* Slider for mobile touch controls */}
              <div className="absolute left-20 top-0 bottom-0 flex items-center">
                <Slider
                  orientation="vertical"
                  min={0}
                  max={100}
                  step={1}
                  value={[engine1Throttle]}
                  onValueChange={(value) => handleThrottleChange(1, value)}
                  className="h-36"
                  disabled={autothrottleActive}
                />
              </div>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              className={cn(
                "mt-2 text-white text-xs",
                engineStartStatus[0] ? "bg-green-700 hover:bg-green-600" : "hover:bg-gray-800"
              )}
              onClick={() => toggleEngineStart(1)}
            >
              <Power className="w-3 h-3 mr-1" />
              {engineStartStatus[0] ? "RUNNING" : "START"}
            </Button>
            
            <div className="text-[10px] text-cyan-400 mt-1">
              N1: {Math.round(engine1Throttle * 0.9 + 10)}%
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="text-white text-xs mb-1">ENG 2</div>
            
            <div className="h-40 w-16 relative">
              {/* Throttle track */}
              <div className="absolute h-full w-6 mx-auto left-0 right-0 bg-gray-800 rounded-md border border-gray-700">
                {/* Position markers - same as engine 1 */}
                <div className="absolute top-0 w-full h-0.5 bg-red-500"></div>
                <div className="absolute top-[15%] w-full h-0.5 bg-yellow-500"></div>
                <div className="absolute bottom-[10%] w-full h-0.5 bg-green-500"></div>
                <div className="absolute bottom-0 w-full h-0.5 bg-blue-500"></div>
                
                {/* Labels - same as engine 1 */}
                <div className="absolute top-1 -left-6 text-[8px] text-red-400">TO/GA</div>
                <div className="absolute top-[16%] -left-6 text-[8px] text-yellow-400">FLX/MCT</div>
                <div className="absolute bottom-[11%] -left-6 text-[8px] text-green-400">CL</div>
                <div className="absolute bottom-1 -left-6 text-[8px] text-blue-400">IDLE</div>
              </div>
              
              {/* Throttle lever */}
              <div 
                className="absolute w-14 h-10 bg-gray-700 rounded-sm border-2 border-gray-600 flex items-center justify-center cursor-grab"
                style={{ 
                  bottom: `${engine2Throttle}%`,
                  left: 0,
                  transition: autothrottleActive ? 'bottom 0.5s ease-out' : 'none'
                }}
              >
                <div className={cn(
                  "h-1.5 w-8 rounded-sm",
                  autothrottleActive ? "bg-green-500" : "bg-gray-400"
                )}></div>
              </div>
              
              {/* Slider for mobile touch controls */}
              <div className="absolute left-20 top-0 bottom-0 flex items-center">
                <Slider
                  orientation="vertical"
                  min={0}
                  max={100}
                  step={1}
                  value={[engine2Throttle]}
                  onValueChange={(value) => handleThrottleChange(2, value)}
                  className="h-36"
                  disabled={autothrottleActive || throttleLock}
                />
              </div>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              className={cn(
                "mt-2 text-white text-xs",
                engineStartStatus[1] ? "bg-green-700 hover:bg-green-600" : "hover:bg-gray-800"
              )}
              onClick={() => toggleEngineStart(2)}
            >
              <Power className="w-3 h-3 mr-1" />
              {engineStartStatus[1] ? "RUNNING" : "START"}
            </Button>
            
            <div className="text-[10px] text-cyan-400 mt-1">
              N1: {Math.round(engine2Throttle * 0.9 + 10)}%
            </div>
          </div>
        </div>
        
        {/* Flaps and speed brakes section */}
        <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-700">
          <div className="flex flex-col items-center gap-2">
            <div className="text-white text-xs mb-1">FLAPS</div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-white text-xs px-2 py-1 h-8"
                onClick={() => changeFlaps(-1)}
              >
                <ChevronUp className="w-4 h-4" />
              </Button>
              
              <div className="w-16 h-8 bg-black border border-gray-600 rounded flex items-center justify-center">
                <span className="text-green-400 text-sm font-mono">{flapsPositions[flapsPosition]}</span>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                className="text-white text-xs px-2 py-1 h-8"
                onClick={() => changeFlaps(1)}
              >
                <ChevronDown className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="text-[10px] text-cyan-400 mt-1">
              CONFIG {flapsPosition}
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="text-white text-xs mb-1">SPEED BRAKE</div>
            
            <div className="w-full px-4">
              <Slider
                min={0}
                max={100}
                step={1}
                value={[speedBrakePosition]}
                onValueChange={handleSpeedBrakeChange}
                className="w-full"
              />
            </div>
            
            <div className="text-[10px] text-cyan-400 mt-1">
              {speedBrakePosition === 0 ? "RETRACTED" : 
               speedBrakePosition < 50 ? "PARTIALLY DEPLOYED" : 
               speedBrakePosition < 100 ? "DEPLOYED" : "FULL"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThrottleQuadrant;
