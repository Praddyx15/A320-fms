import React, { useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  Play, Power, ChevronUp, ChevronDown, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useFMSStore } from "@/state/store";

interface ThrottleQuadrantProps {
  className?: string;
}

// Smoothing function for autothrottle
const lerp = (current: number, target: number, factor: number) => {
  return current + (target - current) * factor;
};

const ThrottleQuadrant: React.FC<ThrottleQuadrantProps> = ({ className }) => {
  const { controlsState, setControlsState } = useFMSStore();
  const [flapsPosition, setFlapsPosition] = React.useState(0);
  const [speedBrakePosition, setSpeedBrakePosition] = React.useState(0);
  const [engineStartStatus, setEngineStartStatus] = React.useState([false, false]);

  const flapsPositions = ["0", "1", "2", "3", "FULL"];

  // Autothrottle logic - smooth adjustment
  useEffect(() => {
    if (!controlsState.athrActive) return;

    const interval = setInterval(() => {
      const targetThrottle = (controlsState.selectedSpeed / 400) * 100; // Simplified mapping

      setControlsState({
        engine1Thrust: lerp(controlsState.engine1Thrust, targetThrottle, 0.02),
        engine2Thrust: lerp(controlsState.engine2Thrust, targetThrottle, 0.02)
      });
    }, 50);

    return () => clearInterval(interval);
  }, [controlsState.athrActive, controlsState.selectedSpeed, controlsState.engine1Thrust, controlsState.engine2Thrust, setControlsState]);

  const handleThrottleChange = (engine: number, value: number[]) => {
    const throttleValue = value[0];

    if (engine === 1) {
      setControlsState({ engine1Thrust: throttleValue });
      if (controlsState.throttleLock) {
        setControlsState({ engine2Thrust: throttleValue });
      }
    } else {
      setControlsState({ engine2Thrust: throttleValue });
    }
  };

  const toggleAutothrottle = () => {
    setControlsState({ athrActive: !controlsState.athrActive });
  };

  const toggleThrottleLock = () => {
    const newLockState = !controlsState.throttleLock;
    setControlsState({ throttleLock: newLockState });

    if (newLockState) {
      setControlsState({ engine2Thrust: controlsState.engine1Thrust });
    }
  };

  const changeFlaps = (increment: number) => {
    const newIndex = Math.max(0, Math.min(flapsPositions.length - 1, flapsPosition + increment));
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

  // Calculate N1 percentage from throttle position
  const calculateN1 = (throttle: number) => Math.round(throttle * 0.9 + 10);

  return (
    <div className={cn("bg-cockpit-panel border-2 border-cockpit-border p-4 rounded-md", className)}>
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-white text-sm font-semibold">Throttle Quadrant</h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className={cn(
                "text-white text-xs",
                controlsState.throttleLock ? "bg-blue-700 hover:bg-blue-600" : "hover:bg-gray-800"
              )}
              onClick={toggleThrottleLock}
            >
              <ArrowRight className="w-3 h-3 mr-1" />
              {controlsState.throttleLock ? "Linked" : "Split"}
            </Button>

            <Button
              variant="outline"
              size="sm"
              className={cn(
                "text-white text-xs",
                controlsState.athrActive ? "bg-green-700 hover:bg-green-600" : "hover:bg-gray-800"
              )}
              onClick={toggleAutothrottle}
            >
              <Play className="w-3 h-3 mr-1" />
              A/THR
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="text-white text-xs mb-1">ENG 1</div>

            <div className="h-40 w-32 relative">
              <div className="absolute h-full w-6 left-0 bg-gray-800 rounded-md border border-gray-700">
                <div className="absolute top-0 w-full h-0.5 bg-red-500"></div>
                <div className="absolute top-[15%] w-full h-0.5 bg-yellow-500"></div>
                <div className="absolute bottom-[10%] w-full h-0.5 bg-green-500"></div>
                <div className="absolute bottom-0 w-full h-0.5 bg-blue-500"></div>

                <div className="absolute top-1 -right-7 text-[8px] text-red-400 w-12">TO/GA</div>
                <div className="absolute top-[16%] -right-7 text-[8px] text-yellow-400 w-12">FLX/MCT</div>
                <div className="absolute bottom-[11%] -right-7 text-[8px] text-green-400 w-12">CL</div>
                <div className="absolute bottom-1 -right-7 text-[8px] text-blue-400 w-12">IDLE</div>
              </div>

              <div
                className="absolute w-14 h-10 bg-gray-700 rounded-sm border-2 border-gray-600 flex items-center justify-center cursor-grab left-0"
                style={{
                  bottom: `${controlsState.engine1Thrust}%`,
                  transition: controlsState.athrActive ? 'bottom 0.5s ease-out' : 'none'
                }}
              >
                <div className={cn(
                  "h-1.5 w-8 rounded-sm",
                  controlsState.athrActive ? "bg-green-500" : "bg-gray-400"
                )}></div>
              </div>

              <div className="absolute right-0 top-0 bottom-0 flex items-center z-20">
                <Slider
                  orientation="vertical"
                  min={0}
                  max={100}
                  step={1}
                  value={[controlsState.engine1Thrust]}
                  onValueChange={(value) => handleThrottleChange(1, value)}
                  className="h-36 cursor-pointer"
                  disabled={controlsState.athrActive}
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
              N1: {calculateN1(controlsState.engine1Thrust)}%
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">

            <div className="h-40 w-32 relative">
              <div className="absolute h-full w-6 right-0 bg-gray-800 rounded-md border border-gray-700">
                <div className="absolute top-0 w-full h-0.5 bg-red-500"></div>
                <div className="absolute top-[15%] w-full h-0.5 bg-yellow-500"></div>
                <div className="absolute bottom-[10%] w-full h-0.5 bg-green-500"></div>
                <div className="absolute bottom-0 w-full h-0.5 bg-blue-500"></div>

                <div className="absolute top-1 -left-7 text-[8px] text-red-400 w-12">TO/GA</div>
                <div className="absolute top-[16%] -left-7 text-[8px] text-yellow-400 w-12">FLX/MCT</div>
                <div className="absolute bottom-[11%] -left-7 text-[8px] text-green-400 w-12">CL</div>
                <div className="absolute bottom-1 -left-7 text-[8px] text-blue-400 w-12">IDLE</div>
              </div>

              <div
                className="absolute w-14 h-10 bg-gray-700 rounded-sm border-2 border-gray-600 flex items-center justify-center cursor-grab right-0"
                style={{
                  bottom: `${controlsState.engine2Thrust}%`,
                  transition: controlsState.athrActive ? 'bottom 0.5s ease-out' : 'none'
                }}
              >
                <div className={cn(
                  "h-1.5 w-8 rounded-sm",
                  controlsState.athrActive ? "bg-green-500" : "bg-gray-400"
                )}></div>
              </div>

              <div className="absolute left-0 top-0 bottom-0 flex items-center z-20">
                <Slider
                  orientation="vertical"
                  min={0}
                  max={100}
                  step={1}
                  value={[controlsState.engine2Thrust]}
                  onValueChange={(value) => handleThrottleChange(2, value)}
                  className="h-36 cursor-pointer"
                  disabled={controlsState.athrActive || controlsState.throttleLock}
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
              N1: {calculateN1(controlsState.engine2Thrust)}%
            </div>
          </div>
        </div>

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

        {/* Help Text */}
        <div className="mt-4 pt-3 border-t border-gray-700">
          <div className="text-[10px] text-gray-400 text-center space-y-1">
            <div>💡 <span className="text-display-cyan">Drag vertical sliders</span> to control throttles</div>
            {controlsState.athrActive && (
              <div className="text-display-amber">⚠️ Disable A/THR to manually control throttles</div>
            )}
            {controlsState.throttleLock && (
              <div className="text-display-green">🔗 Throttles linked - ENG1 controls both</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThrottleQuadrant;
