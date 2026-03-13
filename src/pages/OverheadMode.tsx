import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StandardHeader } from '@/components/layout/StandardHeader';
import OverheadPanel from '@/components/overhead/OverheadPanel';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Gauge, Power, Settings } from 'lucide-react';

export default function OverheadMode() {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen overflow-hidden bg-cockpit-background flex flex-col">
      {/* Header */}
      <StandardHeader
        title="OVERHEAD PANEL"
        subtitle="A320neo CFM LEAP-1A"
        showClock={true}
        showStatusIndicator={true}
      />

      {/* Overhead Panel */}
      <div className="flex-1 overflow-auto p-4 bg-gradient-to-b from-cockpit-background to-cockpit-panel">
        <div className="max-w-7xl mx-auto">
          {/* Info Banner */}
          <div className="bg-cockpit-bezel/30 border border-cockpit-bezel rounded-lg p-4 mb-4 grid grid-cols-3 gap-4">
            <div className="flex items-center gap-2 text-display-white">
              <Power className="h-5 w-5 text-display-green" />
              <div>
                <div className="text-[10px] opacity-70">ELECTRICAL</div>
                <div className="text-sm font-fms-display text-display-green">NORMAL</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-display-white">
              <Gauge className="h-5 w-5 text-display-green" />
              <div>
                <div className="text-[10px] opacity-70">HYDRAULICS</div>
                <div className="text-sm font-fms-display text-display-green">NORMAL</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-display-white">
              <Settings className="h-5 w-5 text-display-green" />
              <div>
                <div className="text-[10px] opacity-70">PNEUMATICS</div>
                <div className="text-sm font-fms-display text-display-green">NORMAL</div>
              </div>
            </div>
          </div>

          {/* Panel Container */}
          <div className="animate-in fade-in duration-500">
            <OverheadPanel />
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="p-2 bg-cockpit-panel border-t border-cockpit-bezel flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/')}
          className="text-display-cyan hover:text-display-cyan/80 border-cockpit-bezel"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Main Cockpit
        </Button>
      </div>
    </div>
  );
}
