import React from 'react';
import { StandardHeader } from '@/components/layout/StandardHeader';
import { useFMSStore } from '@/state/store';
import { Button } from '@/components/ui/button';
import MCDU from '@/components/displays/mcdu/MCDU';
import AircraftChecklist from '@/components/fms/AircraftChecklist';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Monitor, ClipboardList, Map, Activity } from 'lucide-react';
import PFD from '@/components/displays/PFD';
import ND from '@/components/displays/ND';
import ECAM from '@/components/displays/ECAM';
import FCU from '@/components/controls/FCU';
import ThrottleQuadrant from '@/components/controls/ThrottleQuadrant';
import { usePhysicsSim } from '@/core/usePhysicsSim';

export default function SplitViewMode() {
  usePhysicsSim();
  const { layoutState, setSplitViewContent, flightData } = useFMSStore();

  return (
    <div className="h-screen w-screen overflow-hidden bg-cockpit-background flex flex-col">
      {/* Header */}
      <StandardHeader
        title="SPLIT VIEW MODE"
        subtitle="A320neo CFM LEAP-1A"
      />

      {/* Split View */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left 50% - Full Cockpit (Scaled) */}
        <div className="w-1/2 border-r border-cockpit-bezel overflow-hidden bg-cockpit-background p-2">
          <div className="h-full grid gap-2" style={{ gridTemplateRows: '15% 60% 25%' }}>
            {/* FCU */}
            <div className="flex items-center justify-center">
              <div className="scale-75 origin-center">
                <FCU />
              </div>
            </div>

            {/* PFD, ND, ECAM in mini grid */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-pfd-background rounded overflow-hidden">
                <div className="scale-90 origin-top-left h-full">
                  <PFD />
                </div>
              </div>
              <div className="bg-nd-background rounded overflow-hidden">
                <div className="scale-90 origin-top-left h-full">
                  <ND />
                </div>
              </div>
            </div>

            {/* Throttle & ECAM */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center justify-center">
                <div className="scale-75 origin-center">
                  <ThrottleQuadrant />
                </div>
              </div>
              <div className="bg-ecam-background rounded overflow-hidden">
                <div className="scale-75 origin-center h-full">
                  <ECAM />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 50% - Switchable Content */}
        <div className="w-1/2 bg-cockpit-panel p-4 overflow-auto">
          <Tabs value={layoutState.splitViewContent} onValueChange={(v) => setSplitViewContent(v as any)} className="h-full flex flex-col">
            <TabsList className="bg-cockpit-bezel mb-4 p-1 gap-1">
              <TabsTrigger
                value="mcdu"
                className="text-display-white data-[state=active]:bg-cockpit-panel data-[state=active]:text-display-cyan transition-all duration-200 flex items-center gap-2"
              >
                <Monitor className="w-4 h-4" />
                MCDU Enlarged
              </TabsTrigger>
              <TabsTrigger
                value="checklist"
                className="text-display-white data-[state=active]:bg-cockpit-panel data-[state=active]:text-display-cyan transition-all duration-200 flex items-center gap-2"
              >
                <ClipboardList className="w-4 h-4" />
                Checklist
              </TabsTrigger>
              <TabsTrigger
                value="flight-plan"
                className="text-display-white data-[state=active]:bg-cockpit-panel data-[state=active]:text-display-cyan transition-all duration-200 flex items-center gap-2"
              >
                <Map className="w-4 h-4" />
                Flight Plan
              </TabsTrigger>
              <TabsTrigger
                value="system-status"
                className="text-display-white data-[state=active]:bg-cockpit-panel data-[state=active]:text-display-cyan transition-all duration-200 flex items-center gap-2"
              >
                <Activity className="w-4 h-4" />
                System Status
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mcdu" className="flex-1 flex items-center justify-center mt-0 animate-in fade-in duration-300">
              <div className="w-full max-w-2xl">
                <MCDU />
              </div>
            </TabsContent>

            <TabsContent value="checklist" className="flex-1 mt-0 overflow-auto animate-in fade-in duration-300">
              <AircraftChecklist />
            </TabsContent>

            <TabsContent value="flight-plan" className="flex-1 mt-0 overflow-auto animate-in fade-in duration-300">
              <div className="bg-cockpit-bezel rounded-lg p-4 space-y-2">
                <h3 className="text-display-cyan font-fms-display text-sm border-b border-cockpit-panel pb-2">
                  ACTIVE FLIGHT PLAN
                </h3>
                <div className="space-y-1 font-mono text-sm">
                  <div className="flex justify-between text-display-white">
                    <span>FROM:</span>
                    <span className="text-display-green">{flightData.departure}</span>
                  </div>
                  <div className="flex justify-between text-display-white">
                    <span>TO:</span>
                    <span className="text-display-green">{flightData.destination}</span>
                  </div>
                  <div className="flex justify-between text-display-white">
                    <span>ALT:</span>
                    <span className="text-display-cyan">{flightData.cruiseAltitude} FT</span>
                  </div>
                  <div className="flex justify-between text-display-white">
                    <span>DISTANCE:</span>
                    <span className="text-display-cyan">245 NM</span>
                  </div>
                  <div className="flex justify-between text-display-white">
                    <span>ETE:</span>
                    <span className="text-display-cyan">00:45</span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="system-status" className="flex-1 mt-0 overflow-auto animate-in fade-in duration-300">
              <div className="bg-cockpit-bezel rounded-lg p-4 space-y-3">
                <h3 className="text-display-cyan font-fms-display text-sm border-b border-cockpit-panel pb-2">
                  SYSTEM STATUS
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'HYDRAULICS', status: 'NORMAL', color: 'text-display-green' },
                    { name: 'ELECTRICAL', status: 'NORMAL', color: 'text-display-green' },
                    { name: 'FUEL', status: 'NORMAL', color: 'text-display-green' },
                    { name: 'PNEUMATIC', status: 'NORMAL', color: 'text-display-green' },
                    { name: 'FLIGHT CONTROLS', status: 'NORMAL', color: 'text-display-green' },
                    { name: 'ENGINES', status: 'NORMAL', color: 'text-display-green' },
                  ].map((sys) => (
                    <div key={sys.name} className="bg-cockpit-panel rounded p-2">
                      <div className="text-display-white text-[10px]">{sys.name}</div>
                      <div className={`${sys.color} font-fms-display text-xs`}>{sys.status}</div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
