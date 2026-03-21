import React from "react";
import { useStore } from "@/state/store";

const PerfPage: React.FC = () => {
  const flightData = useStore((state) => state.flightData);
  const controlsState = useStore((state) => state.controlsState);

  // Get V-speeds from store
  const v1 = controlsState.v1;
  const vr = controlsState.vr;
  const v2 = controlsState.v2;

  // Validation logic
  const v1Valid = v1 >= 100 && v1 <= 185;
  const vrValid = vr >= v1 + 5 && vr <= 190;
  const v2Valid = v2 >= vr + 10 && v2 <= 200;

  // Color coding based on validation
  const getVSpeedColor = (valid: boolean, value: number) => {
    if (value === 0) return "text-cyan"; // Not entered
    return valid ? "text-green-400" : "text-amber-500"; // Valid green, invalid amber
  };

  return (
    <div className="font-fms text-display-green leading-tight h-full flex flex-col">
      {/* Title */}
      <div className="text-center text-white text-xl mb-2">
        PERF TAKE OFF
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-2 text-sm">
        {/* Runway */}
        <div className="flex justify-between">
          <span className="text-white">RWY</span>
          <span className="text-white text-lg">25C</span>
        </div>

        {/* Flaps */}
        <div className="flex justify-between">
          <span className="text-white">FLAPS</span>
          <span className="text-cyan text-lg">1+F</span>
        </div>

        {/* V-Speeds Section */}
        <div className="mt-4 space-y-1">
          {/* V1 */}
          <div className="flex justify-between items-center">
            <span className="text-white">&lt;V1</span>
            <div className="flex items-center gap-2">
              <span className={`text-lg ${getVSpeedColor(v1Valid, v1)}`}>
                {v1 > 0 ? v1.toFixed(0) : '---'}
              </span>
              {v1 > 0 && !v1Valid && (
                <span className="text-amber-500 text-xs">!</span>
              )}
            </div>
          </div>

          {/* VR */}
          <div className="flex justify-between items-center">
            <span className="text-white">&lt;VR</span>
            <div className="flex items-center gap-2">
              <span className={`text-lg ${getVSpeedColor(vrValid, vr)}`}>
                {vr > 0 ? vr.toFixed(0) : '---'}
              </span>
              {vr > 0 && !vrValid && (
                <span className="text-amber-500 text-xs">!</span>
              )}
            </div>
          </div>

          {/* V2 */}
          <div className="flex justify-between items-center">
            <span className="text-white">&lt;V2</span>
            <div className="flex items-center gap-2">
              <span className={`text-lg ${getVSpeedColor(v2Valid, v2)}`}>
                {v2 > 0 ? v2.toFixed(0) : '---'}
              </span>
              {v2 > 0 && !v2Valid && (
                <span className="text-amber-500 text-xs">!</span>
              )}
            </div>
          </div>
        </div>

        {/* Validation Messages */}
        {v1 > 0 && !v1Valid && (
          <div className="text-amber-500 text-xs">V1: 100-185 kts</div>
        )}
        {vr > 0 && !vrValid && (
          <div className="text-amber-500 text-xs">VR: V1+5 min</div>
        )}
        {v2 > 0 && !v2Valid && (
          <div className="text-amber-500 text-xs">V2: VR+10 min</div>
        )}

        {/* Other Fields */}
        <div className="mt-4 space-y-1">
          <div className="flex justify-between">
            <span className="text-white">TRANS ALT</span>
            <span className="text-white text-lg">5000</span>
          </div>

          <div className="flex justify-between">
            <span className="text-white">THR RED</span>
            <span className="text-white text-lg">1500</span>
          </div>

          <div className="flex justify-between">
            <span className="text-white">ACC ALT</span>
            <span className="text-white text-lg">1500</span>
          </div>

          <div className="flex justify-between">
            <span className="text-white">ENG OUT ACC</span>
            <span className="text-white text-lg">1500</span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-display-green/30 pt-2 mt-2">
        <div className="flex justify-between text-sm">
          <span className="text-white">FLEX TO TEMP</span>
          <span className="text-cyan text-lg">62°C</span>
        </div>
      </div>
    </div>
  );
};

export default PerfPage;
