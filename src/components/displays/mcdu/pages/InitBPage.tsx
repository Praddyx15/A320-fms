import React from "react";
import { useStore } from "@/state/store";

const InitBPage: React.FC = () => {
  const flightData = useStore((state) => state.flightData);

  // Conversions and Calculations
  const zfwTons = (flightData.zeroFuelWeight / 1000).toFixed(1);
  const zfwCg = "25.0"; // Default CG for now

  // TRIP FUEL (Simulated calculation)
  const tripFuelTons = (flightData.tripFuel / 1000).toFixed(1);

  const blockFuelKg = flightData.tripFuel + flightData.reserve + flightData.alternateFuel + flightData.finalReserve;
  const blockFuelTons = (blockFuelKg / 1000).toFixed(1);

  // TOW = ZFW + Block
  const towTons = ((flightData.zeroFuelWeight + blockFuelKg) / 1000).toFixed(1);
  const lwTons = ((flightData.zeroFuelWeight + flightData.finalReserve + flightData.alternateFuel) / 1000).toFixed(1);

  // Logic for Colors
  const isZfwSet = flightData.zeroFuelWeight > 1000;
  const isBlockSet = blockFuelKg > 1000;

  return (
    <div className="font-mcdu text-display-green h-full flex flex-col text-lg uppercase leading-none p-1">
      {/* Title */}
      <div className="flex justify-between items-center border-b border-gray-700/50 pb-1 mb-2">
        <span className="text-display-white">INIT</span>
        <span className="text-display-white text-sm">FUEL PRED</span>
        <div className="flex gap-2">
          <span className="text-display-white"></span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex flex-col gap-3 font-mcdu">

        {/* ROW 1: TAXI | ZFW/ZFWCG */}
        <div className="flex justify-between items-end">
          <div>
            <div className="text-display-white text-sm mb-1">TAXI</div>
            <div className="text-display-cyan">0.2</div>
          </div>
          <div className="text-right">
            <div className="text-display-white text-sm mb-1">ZFW/ZFWCG</div>
            <div className={isZfwSet ? "text-display-cyan" : "text-display-amber"}>
              {isZfwSet ? `${zfwTons} / ${zfwCg}` : "___._ / __._"}
            </div>
          </div>
        </div>

        {/* ROW 2: TRIP/TIME | BLOCK */}
        <div className="flex justify-between items-end">
          <div>
            <div className="text-display-white text-sm mb-1">TRIP/TIME</div>
            <div className="text-display-green">{tripFuelTons} / ----</div>
          </div>
          <div className="text-right">
            <div className="text-display-white text-sm mb-1">BLOCK</div>
            <div className={isBlockSet ? "text-display-cyan" : "text-display-amber border border-display-amber px-1"}>
              {isBlockSet ? `${blockFuelTons}` : "     "}
            </div>
          </div>
        </div>

        {/* ROW 3: RTE RSV/% | FUEL PLANNING title */}
        <div className="flex justify-between items-end">
          <div>
            <div className="text-display-white text-sm mb-1">RTE RSV/%</div>
            <div className="text-display-green">{(flightData.reserve / 1000).toFixed(1)} / 5.0</div>
          </div>
          {/* Center placeholder from FBW */}
          {!isBlockSet && (
            <div className="text-center text-display-amber text-sm leading-tight flex flex-col">
              <span>FUEL</span>
              <span>PLANNING {"}"}</span>
            </div>
          )}
        </div>

        {/* ROW 4: ALTN/TIME | TOW / LW */}
        <div className="flex justify-between items-end">
          <div>
            <div className="text-display-white text-sm mb-1">ALTN/TIME</div>
            <div className="text-display-green">{(flightData.alternateFuel / 1000).toFixed(1)} / ----</div>
          </div>
          <div className="text-right">
            <div className="text-display-white text-sm mb-1">TOW / LW</div>
            <div className="text-display-green">{towTons} / {lwTons}</div>
          </div>
        </div>

        {/* ROW 5: FINAL/TIME | TRIP WIND */}
        <div className="flex justify-between items-end">
          <div>
            <div className="text-display-white text-sm mb-1">FINAL/TIME</div>
            <div className="text-display-green">{(flightData.finalReserve / 1000).toFixed(1)} / 0030</div>
          </div>
          <div className="text-right">
            <div className="text-display-white text-sm mb-1">TRIP WIND</div>
            <div className="text-display-cyan text-sm">HD000</div>
          </div>
        </div>

        {/* ROW 6: MIN DEST FOB | EXTRA */}
        <div className="flex justify-between items-end">
          <div>
            <div className="text-display-white text-sm mb-1">MIN DEST FOB</div>
            <div className="text-display-cyan text-sm">--.-</div>
          </div>
          <div className="text-right">
            <div className="text-display-white text-sm mb-1">EXTRA / TIME</div>
            <div className="text-display-green text-sm">0.0 / ----</div>
          </div>
        </div>

      </div>

      {/* Navigation */}
      <div className="mt-auto flex justify-between">
        <span className="text-display-white text-sm">&lt; INIT A</span>
        <span className="text-display-white text-sm"></span>
      </div>
    </div>
  );
};

export default InitBPage;
