import React from 'react';
import { useFMSStore } from '@/state/store';
import { AirspeedIndicator } from './AirspeedIndicator';
import { AttitudeIndicatorAnalog } from './AttitudeIndicatorAnalog';
import { Altimeter } from './Altimeter';
import { TurnCoordinator } from './TurnCoordinator';
import { HeadingIndicator } from './HeadingIndicator';
import { VerticalSpeedIndicator } from './VerticalSpeedIndicator';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BasicInstrumentsPanelProps {
  onClose: () => void;
}

export const BasicInstrumentsPanel: React.FC<BasicInstrumentsPanelProps> = ({ onClose }) => {
  const { controlsState, efisSettings } = useFMSStore();

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-cockpit-panel border-2 border-cockpit-border rounded-lg shadow-2xl w-full max-w-5xl animate-scale-in">
        {/* Header */}
        <div className="bg-black border-b border-cockpit-border p-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-display-green rounded-full animate-pulse" />
            <h2 className="text-white font-fcu text-lg tracking-wider">
              BASIC FLIGHT INSTRUMENTS
            </h2>
            <span className="text-xs text-gray-400 font-mono">SIX-PACK VIEW</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-white hover:bg-cockpit-dark"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Instruments Grid - 2 rows x 3 columns */}
        <div className="p-6 grid grid-cols-3 gap-6">
          {/* Top Row */}
          <div className="w-full">
            <AirspeedIndicator airspeed={controlsState.ias} />
          </div>
          <div className="w-full">
            <AttitudeIndicatorAnalog 
              pitch={controlsState.pitch} 
              roll={controlsState.roll} 
            />
          </div>
          <div className="w-full">
            <Altimeter 
              altitude={controlsState.altitude} 
              qnh={efisSettings.qnh}
            />
          </div>

          {/* Bottom Row */}
          <div className="w-full">
            <TurnCoordinator 
              roll={controlsState.roll} 
              yaw={controlsState.yaw} 
            />
          </div>
          <div className="w-full">
            <HeadingIndicator heading={controlsState.heading} />
          </div>
          <div className="w-full">
            <VerticalSpeedIndicator vsi={controlsState.vsi} />
          </div>
        </div>

        {/* Footer Info */}
        <div className="bg-black border-t border-cockpit-border p-2 flex items-center justify-between text-xs font-mono text-gray-400">
          <span>Press Ctrl+B to toggle</span>
          <span className="text-display-cyan">
            IAS: {Math.round(controlsState.ias)} KT | 
            ALT: {Math.round(controlsState.altitude)} FT | 
            HDG: {Math.round(controlsState.heading)}°
          </span>
        </div>
      </div>
    </div>
  );
};
