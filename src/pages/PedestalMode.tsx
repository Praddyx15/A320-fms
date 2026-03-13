import React from 'react';
import FCU from '@/components/controls/FCU';
import MCDU from '@/components/displays/mcdu/MCDU';
import ThrottleQuadrant from '@/components/controls/ThrottleQuadrant';
import { StandardHeader } from '@/components/layout/StandardHeader';

export default function PedestalMode() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-cockpit-background flex flex-col">
      {/* Header */}
      <StandardHeader
        title="PEDESTAL VIEW"
        subtitle="A320neo CFM LEAP-1A"
      />

      {/* Pedestal Grid - Mimics A320 pedestal layout */}
      <div
        className="flex-1 grid gap-4 p-6 overflow-hidden bg-gradient-to-b from-cockpit-background to-cockpit-panel"
        style={{
          gridTemplateRows: '15% 50% 35%',
          gridTemplateColumns: '1fr 1fr',
        }}
      >
        {/* FCU - Top spanning both columns */}
        <div className="col-span-2 flex items-center justify-center animate-in fade-in slide-in-from-top duration-500">
          <FCU />
        </div>

        {/* Left MCDU */}
        <div className="flex items-center justify-center animate-in fade-in slide-in-from-left duration-500" style={{ animationDelay: '100ms' }}>
          <div className="h-full w-full max-w-[600px] flex items-center justify-center hover:scale-[1.02] transition-transform duration-200">
            <MCDU />
          </div>
        </div>

        {/* Right MCDU */}
        <div className="flex items-center justify-center animate-in fade-in slide-in-from-right duration-500" style={{ animationDelay: '150ms' }}>
          <div className="h-full w-full max-w-[600px] flex items-center justify-center hover:scale-[1.02] transition-transform duration-200">
            <MCDU />
          </div>
        </div>

        {/* Throttle Quadrant - Bottom spanning both columns */}
        <div className="col-span-2 flex items-center justify-center animate-in fade-in slide-in-from-bottom duration-500" style={{ animationDelay: '200ms' }}>
          <ThrottleQuadrant />
        </div>
      </div>
    </div>
  );
}
