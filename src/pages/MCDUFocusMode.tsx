import React from 'react';
import MCDU from '@/components/displays/mcdu/MCDU';
import { useFMSStore } from '@/state/store';
import { StandardHeader } from '@/components/layout/StandardHeader';
import { Plane, Gauge, Navigation, Fuel } from 'lucide-react';

export default function MCDUFocusMode() {
  const { flightData, flightMode, controlsState } = useFMSStore();

  return (
    <div className="h-screen w-screen overflow-hidden bg-cockpit-background flex flex-col">
      {/* Header */}
      <StandardHeader
        title="MCDU FOCUS MODE"
        subtitle="A320neo CFM LEAP-1A"
      />

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
        <div className="flex gap-4 h-full max-h-[calc(100vh-4rem)]">
          {/* MCDU - 60% width */}
          <div className="w-[60vw] max-w-[800px] flex items-center justify-center animate-fade-in">
            <div className="w-full h-full max-h-[80vh] flex items-center justify-center">
              <MCDU />
            </div>
          </div>

          {/* Minimal Sidebar - 40% */}
          <div className="w-[35vw] max-w-[400px] bg-cockpit-panel border border-cockpit-bezel rounded-lg p-4 space-y-3 overflow-auto animate-fade-in">
            <h2 className="text-display-cyan font-fms-display text-xs border-b border-cockpit-bezel pb-2">
              FLIGHT STATUS
            </h2>

            {/* Flight Phase */}
            <div className="space-y-1">
              <div className="text-display-white text-[10px] opacity-70">PHASE</div>
              <div className="text-display-green font-fms-display text-sm flex items-center gap-2">
                <Plane className="h-4 w-4" />
                {flightMode.toUpperCase()}
              </div>
            </div>

            {/* Altitude */}
            <div className="space-y-1">
              <div className="text-display-white text-[10px] opacity-70">ALTITUDE</div>
              <div className="text-display-green font-fms-display text-sm flex items-center gap-2">
                <Gauge className="h-4 w-4" />
                {Math.round(controlsState.altitude).toLocaleString()} FT
              </div>
            </div>

            {/* Speed */}
            <div className="space-y-1">
              <div className="text-display-white text-[10px] opacity-70">SPEED</div>
              <div className="text-display-green font-fms-display text-sm">
                {Math.round(controlsState.ias)} KTS
              </div>
            </div>

            {/* Heading */}
            <div className="space-y-1">
              <div className="text-display-white text-[10px] opacity-70">HEADING</div>
              <div className="text-display-green font-fms-display text-sm flex items-center gap-2">
                <Navigation className="h-4 w-4" />
                {Math.round(controlsState.heading).toString().padStart(3, '0')}°
              </div>
            </div>

            {/* Fuel */}
            <div className="space-y-1">
              <div className="text-display-white text-[10px] opacity-70">FUEL REMAINING</div>
              <div className="text-display-amber font-fms-display text-sm flex items-center gap-2">
                <Fuel className="h-4 w-4" />
                12500 KG
              </div>
            </div>

            {/* Next Waypoint */}
            <div className="space-y-1 pt-2 border-t border-cockpit-bezel">
              <div className="text-display-white text-[10px] opacity-70">NEXT WAYPOINT</div>
              <div className="text-display-magenta font-fms-display text-sm">
                {flightData.destination || 'N/A'}
              </div>
              <div className="text-display-cyan text-[10px]">
                ETA: {new Date(Date.now() + 45 * 60000).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
