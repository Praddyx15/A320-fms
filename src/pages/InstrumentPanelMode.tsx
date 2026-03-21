import React from 'react';
import PFD from '@/components/displays/PFD';
import ND from '@/components/displays/ND';
import ECAM from '@/components/displays/ECAM';
import FCU from '@/components/controls/FCU';
import { StandardHeader } from '@/components/layout/StandardHeader';
import { usePhysicsSim } from '@/core/usePhysicsSim';
import { useFMSStore } from '@/state/store';

export default function InstrumentPanelMode() {
  usePhysicsSim();
  const { flightData, controlsState } = useFMSStore();

  return (
    <div className="h-screen w-screen overflow-hidden bg-cockpit-background flex flex-col">
      {/* Header with FCU - 20% */}
      <header className="h-[20vh] bg-cockpit-panel border-b border-cockpit-bezel p-2 flex flex-col gap-2">
        <StandardHeader
          title="INSTRUMENT PANEL"
          subtitle="A320neo CFM LEAP-1A"
          showClock={true}
          showStatusIndicator={true}
        />
        <div className="flex-1 flex items-center justify-center">
          <FCU />
        </div>
      </header>

      {/* Main instruments - 60% */}
      <div className="h-[60vh] flex gap-2 p-2">
        {/* PFD - Left 50% */}
        <div className="w-1/2 bg-pfd-background rounded-lg overflow-hidden animate-fade-in">
          <PFD />
        </div>

        {/* ND - Right 50% */}
        <div className="w-1/2 bg-nd-background rounded-lg overflow-hidden animate-fade-in">
          <ND />
        </div>
      </div>

      {/* ECAM - Bottom 20% */}
      <div className="h-[20vh] p-2 pt-0">
        <div className="h-full bg-ecam-background rounded-lg overflow-hidden animate-fade-in">
          <ECAM />
        </div>
      </div>
    </div>
  );
}
