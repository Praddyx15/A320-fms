import React from "react";
import { useStore } from "@/state/store";

const InitPage: React.FC = () => {
  const flightData = useStore((state) => state.flightData);

  return (
    <div className="font-fms text-display-green leading-tight h-full flex flex-col text-xs">
      {/* Title */}
      <div className="text-center text-white text-base mb-1 pb-1 border-b border-display-green/30">
        INIT A
      </div>

      {/* Main Content - Two Column Layout */}
      <div className="flex-1 flex gap-4">
        {/* Left Column */}
        <div className="flex-1 space-y-1">
          {/* L1: FROM/TO */}
          <div>
            <div className="text-white text-[10px]">&lt;FROM/TO</div>
            <div className="text-cyan text-sm font-bold">
              {flightData.departure || '----'}/{flightData.destination || '----'}
            </div>
          </div>

          {/* L2: ALTN */}
          <div>
            <div className="text-white text-[10px]">&lt;ALTN</div>
            <div className="text-cyan text-sm">{flightData.alternate || '----'}</div>
          </div>

          {/* L3: FLT NBR */}
          <div>
            <div className="text-white text-[10px]">FLT NBR</div>
            <div className="text-white text-sm">{flightData.flightNumber || '--------'}</div>
          </div>

          {/* L4: LAT (placeholder) */}
          <div className="mt-2">
            <div className="text-white text-[10px]">LAT</div>
            <div className="text-white text-sm">----</div>
          </div>

          {/* L5: LONG (placeholder) */}
          <div>
            <div className="text-white text-[10px]">LONG</div>
            <div className="text-white text-sm">----</div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 space-y-1 text-right">
          {/* R1: CO RTE */}
          <div>
            <div className="text-white text-[10px]">CO RTE&gt;</div>
            <div className="text-cyan text-sm">--------</div>
          </div>

          {/* R2: Reserved */}
          <div className="h-8"></div>

          {/* R3: Reserved */}
          <div className="h-8"></div>

          {/* R4: COST INDEX */}
          <div className="mt-2">
            <div className="text-white text-[10px]">COST INDEX&gt;</div>
            <div className="text-cyan text-sm">{flightData.costIndex || '---'}</div>
          </div>

          {/* R5: CRZ FL/TEMP */}
          <div>
            <div className="text-white text-[10px]">CRZ FL/TEMP&gt;</div>
            <div className="text-cyan text-sm">
              {flightData.cruiseAltitude ? `FL${Math.floor(flightData.cruiseAltitude / 100).toString().padStart(3, '0')}` : '-----'}/---
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Fuel Data */}
      <div className="border-t border-display-green/30 pt-1 mt-1">
        <div className="grid grid-cols-3 gap-x-2 text-[10px]">
          <div>
            <div className="text-white">TRIP</div>
            <div className="text-white text-xs">{flightData.tripFuel.toFixed(1)}</div>
          </div>
          <div>
            <div className="text-white">RTE RSV</div>
            <div className="text-white text-xs">{flightData.reserve.toFixed(1)}</div>
          </div>
          <div>
            <div className="text-white">ALTN</div>
            <div className="text-white text-xs">{flightData.alternateFuel.toFixed(1)}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-x-2 text-[10px] mt-0.5">
          <div>
            <div className="text-white">FINAL</div>
            <div className="text-white text-xs">{flightData.finalReserve.toFixed(1)}</div>
          </div>
          <div>
            <div className="text-white">ZFW</div>
            <div className="text-white text-xs">{flightData.zeroFuelWeight.toFixed(1)}</div>
          </div>
          <div>
            <div className="text-white">BLOCK</div>
            <div className="text-white text-xs">
              {(flightData.tripFuel + flightData.reserve + flightData.alternateFuel + flightData.finalReserve).toFixed(1)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InitPage;
