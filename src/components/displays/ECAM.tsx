import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useFMSStore } from "@/state/store";
import ECAMLowerDisplay from "./ECAMLowerDisplay";

interface ECAMProps {
  className?: string;
}

const ECAM: React.FC<ECAMProps> = ({ className }) => {
  const { engineData, systemsState, flightData } = useFMSStore();
  const [selectedPage, setSelectedPage] = useState("ENG");

  // Simulated engine parameters
  const engine1 = {
    n1: engineData?.n1Left || 85.2,
    n2: 94.5,
    egt: engineData?.egtLeft || 715,
    ff: engineData?.fuelFlowLeft || 1240,
    oilPress: engineData?.oilPressureLeft || 38,
    oilTemp: engineData?.oilTempLeft || 82,
    oilQty: 21.5,
    vib: engineData?.vibrationLeft || 0.4,
  };

  const engine2 = {
    n1: engineData?.n1Right || 85.5,
    n2: 94.3,
    egt: engineData?.egtRight || 718,
    ff: engineData?.fuelFlowRight || 1235,
    oilPress: engineData?.oilPressureRight || 39,
    oilTemp: engineData?.oilTempRight || 81,
    oilQty: 21.8,
    vib: engineData?.vibrationRight || 0.3,
  };

  const fuel = {
    fobLeft: 5420,
    fobCenter: 4850,
    fobRight: 5380,
    fobTotal: 15650,
  };

  // Hydraulic systems
  const hydraulics = {
    green: systemsState?.hydraulic?.green !== false,
    yellow: systemsState?.hydraulic?.yellow !== false,
    blue: systemsState?.hydraulic?.blue !== false,
  };

  return (
    <div
      className={cn("relative w-full h-full flex flex-col", className)}
      style={{ backgroundColor: '#000000' }}
    >
      {/* A320neo ECAM Display */}
      <div className="flex-1 p-4 flex flex-col overflow-auto">
        {/* Title Bar */}
        <div className="h-10 border-b border-display-white/20 flex items-center justify-center mb-4">
          <span className="text-display-cyan text-lg font-bold tracking-wider">ENGINE / SYSTEMS</span>
        </div>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-2 gap-6">
          {/* Left Side: Engine Parameters */}
          <div className="flex flex-col">
            <div className="text-display-white text-sm mb-3 border-b border-display-white/20 pb-2">
              ENGINE PARAMETERS
            </div>

            {/* Engine 1 and 2 Side-by-Side */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* Engine 1 */}
              <div className="flex flex-col space-y-2">
                <div className="text-display-cyan text-xs font-bold mb-1 text-center">ENG 1</div>

                {/* N1 */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">N1</span>
                  <span className="text-display-green text-base font-bold font-mono">{engine1.n1.toFixed(1)}%</span>
                </div>

                {/* N2 */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">N2</span>
                  <span className="text-display-green text-sm font-mono">{engine1.n2.toFixed(1)}%</span>
                </div>

                {/* EGT */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">EGT</span>
                  <span className={cn(
                    "text-sm font-mono",
                    engine1.egt > 800 ? "text-display-red" : "text-display-green"
                  )}>
                    {engine1.egt}°C
                  </span>
                </div>

                {/* FF */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">FF</span>
                  <span className="text-display-white text-sm font-mono">{engine1.ff} KG/H</span>
                </div>

                {/* Oil Press */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">OIL P</span>
                  <span className="text-display-green text-xs font-mono">{engine1.oilPress} PSI</span>
                </div>

                {/* Oil Temp */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">OIL T</span>
                  <span className="text-display-green text-xs font-mono">{engine1.oilTemp}°C</span>
                </div>

                {/* Vibration */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">VIB</span>
                  <span className={cn(
                    "text-xs font-mono",
                    engine1.vib > 0.7 ? "text-display-amber" : "text-display-green"
                  )}>
                    {engine1.vib.toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Engine 2 */}
              <div className="flex flex-col space-y-2">
                <div className="text-display-cyan text-xs font-bold mb-1 text-center">ENG 2</div>

                {/* N1 */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">N1</span>
                  <span className="text-display-green text-base font-bold font-mono">{engine2.n1.toFixed(1)}%</span>
                </div>

                {/* N2 */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">N2</span>
                  <span className="text-display-green text-sm font-mono">{engine2.n2.toFixed(1)}%</span>
                </div>

                {/* EGT */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">EGT</span>
                  <span className={cn(
                    "text-sm font-mono",
                    engine2.egt > 800 ? "text-display-red" : "text-display-green"
                  )}>
                    {engine2.egt}°C
                  </span>
                </div>

                {/* FF */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">FF</span>
                  <span className="text-display-white text-sm font-mono">{engine2.ff} KG/H</span>
                </div>

                {/* Oil Press */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">OIL P</span>
                  <span className="text-display-green text-xs font-mono">{engine2.oilPress} PSI</span>
                </div>

                {/* Oil Temp */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">OIL T</span>
                  <span className="text-display-green text-xs font-mono">{engine2.oilTemp}°C</span>
                </div>

                {/* Vibration */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">VIB</span>
                  <span className={cn(
                    "text-xs font-mono",
                    engine2.vib > 0.7 ? "text-display-amber" : "text-display-green"
                  )}>
                    {engine2.vib.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>

            {/* Fuel Display */}
            <div className="mt-4 border-t border-display-white/20 pt-3">
              <div className="text-display-white text-sm mb-2">FUEL</div>
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">LEFT</span>
                  <span className="text-display-green text-sm font-mono">{fuel.fobLeft} KG</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">CENTER</span>
                  <span className="text-display-green text-sm font-mono">{fuel.fobCenter} KG</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-display-white/60">RIGHT</span>
                  <span className="text-display-green text-sm font-mono">{fuel.fobRight} KG</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-display-white/20">
                  <span className="text-[11px] text-display-cyan font-bold">FOB</span>
                  <span className="text-display-cyan text-base font-bold font-mono">{fuel.fobTotal} KG</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Systems Status */}
          <div className="flex flex-col">
            <div className="text-display-white text-sm mb-3 border-b border-display-white/20 pb-2">
              SYSTEMS STATUS
            </div>

            <div className="space-y-4">
              {/* Hydraulics */}
              <div>
                <div className="text-display-cyan text-xs font-bold mb-2">HYDRAULIC</div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">GREEN</span>
                    <span className={cn(
                      "text-sm font-bold",
                      hydraulics.green ? "text-display-green" : "text-display-amber"
                    )}>
                      {hydraulics.green ? "NORM" : "OFF"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">BLUE</span>
                    <span className={cn(
                      "text-sm font-bold",
                      hydraulics.blue ? "text-display-green" : "text-display-amber"
                    )}>
                      {hydraulics.blue ? "NORM" : "OFF"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">YELLOW</span>
                    <span className={cn(
                      "text-sm font-bold",
                      hydraulics.yellow ? "text-display-green" : "text-display-amber"
                    )}>
                      {hydraulics.yellow ? "NORM" : "OFF"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Electrical */}
              <div>
                <div className="text-display-cyan text-xs font-bold mb-2">ELECTRICAL</div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">GEN 1</span>
                    <span className="text-display-green text-sm font-bold">ON</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">GEN 2</span>
                    <span className="text-display-green text-sm font-bold">ON</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">BAT 1</span>
                    <span className="text-display-green text-sm font-bold">AUTO</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">BAT 2</span>
                    <span className="text-display-green text-sm font-bold">AUTO</span>
                  </div>
                </div>
              </div>

              {/* Flight Controls */}
              <div>
                <div className="text-display-cyan text-xs font-bold mb-2">FLIGHT CONTROLS</div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">ELAC 1</span>
                    <span className="text-display-green text-sm font-bold">NORM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">ELAC 2</span>
                    <span className="text-display-green text-sm font-bold">NORM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">SEC 1</span>
                    <span className="text-display-green text-sm font-bold">NORM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">FAC 1</span>
                    <span className="text-display-green text-sm font-bold">NORM</span>
                  </div>
                </div>
              </div>

              {/* Pneumatics */}
              <div>
                <div className="text-display-cyan text-xs font-bold mb-2">PNEUMATIC</div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">ENG 1 BLEED</span>
                    <span className="text-display-green text-sm font-bold">ON</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">ENG 2 BLEED</span>
                    <span className="text-display-green text-sm font-bold">ON</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-display-white/60">APU BLEED</span>
                    <span className="text-display-white/60 text-sm font-bold">OFF</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower ECAM Section */}
        <div className="mt-4 pt-4 border-t border-display-white/20">
          {/* Page Selector Buttons */}
          <div className="flex flex-wrap gap-1 mb-3">
            {['ENG', 'BLEED', 'PRESS', 'ELEC', 'HYD', 'FUEL', 'APU', 'COND', 'DOOR', 'WHEEL', 'F/CTL', 'STS'].map((page) => (
              <button
                key={page}
                onClick={() => setSelectedPage(page)}
                className={cn(
                  "px-2 py-1 text-[10px] font-mono rounded transition-colors",
                  selectedPage === page
                    ? "bg-display-cyan text-black"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                )}
              >
                {page}
              </button>
            ))}
          </div>

          {/* Lower ECAM Display */}
          <div className="h-64 border border-display-white/20 rounded">
            <ECAMLowerDisplay selectedPage={selectedPage} />
          </div>
        </div>

        {/* Bottom Memo Line */}
        <div className="mt-3 pt-2 border-t border-display-white/20">
          <div className="text-display-green text-[10px] font-mono">
            ALL SYSTEMS NORMAL - {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} UTC
          </div>
        </div>
      </div>
    </div>
  );
};

export default ECAM;
