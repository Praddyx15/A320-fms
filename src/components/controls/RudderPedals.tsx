import React, { useState, useRef, useEffect } from 'react';
import { useFMSStore } from '@/state/store';
import { soundSystem } from '@/lib/soundSystem';

export default function RudderPedals() {
  const { controlsState, setControlsState } = useFMSStore();
  const [leftPedal, setLeftPedal] = useState(50); // 0-100, 50 is center
  const [rightPedal, setRightPedal] = useState(50);
  const [isDragging, setIsDragging] = useState<'left' | 'right' | null>(null);

  // Convert pedal position to yaw (-30 to +30 degrees)
  const yaw = ((leftPedal - rightPedal) / 100) * 30;

  useEffect(() => {
    setControlsState({
      ...controlsState,
      yaw,
    });
  }, [yaw]);

  const handlePedalPress = (pedal: 'left' | 'right', value: number) => {
    soundSystem.play('button-press');

    if (pedal === 'left') {
      setLeftPedal(value);
      setRightPedal(100 - value); // Opposite pedal moves inversely
    } else {
      setRightPedal(value);
      setLeftPedal(100 - value);
    }
  };

  const resetPedals = () => {
    soundSystem.play('button-click');
    setLeftPedal(50);
    setRightPedal(50);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-cockpit-panel rounded-lg border-2 border-cockpit-bezel">
      {/* Title */}
      <div className="text-display-cyan font-mono text-sm font-bold tracking-wider">
        RUDDER PEDALS
      </div>

      {/* Pedals Visual */}
      <div className="relative w-full max-w-md">
        {/* Left Pedal */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-gray-500">LEFT PEDAL</span>
            <span className="text-xs font-mono text-display-cyan">
              {((leftPedal - 50) * 2).toFixed(0)}%
            </span>
          </div>
          <div className="relative h-16 bg-cockpit-bezel rounded-lg border-2 border-cockpit-panel overflow-hidden">
            {/* Track */}
            <div className="absolute inset-0 flex items-center px-2">
              <div className="w-full h-1 bg-gray-700 rounded" />
              <div className="absolute left-1/2 w-0.5 h-full bg-gray-600" />
            </div>

            {/* Pedal */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded border-2 border-gray-500 shadow-lg cursor-pointer transition-all hover:border-display-cyan"
              style={{
                left: `calc(${leftPedal}% - 24px)`,
                boxShadow: isDragging === 'left'
                  ? '0 0 20px rgba(0, 255, 255, 0.5)'
                  : '0 4px 6px rgba(0,0,0,0.3)',
              }}
              onMouseDown={() => setIsDragging('left')}
            >
              <div className="absolute inset-2 border border-gray-400 rounded opacity-50" />
            </div>
          </div>

          {/* Slider for precise control */}
          <input
            type="range"
            min="0"
            max="100"
            value={leftPedal}
            onChange={(e) => handlePedalPress('left', Number(e.target.value))}
            className="w-full mt-2 h-2 bg-cockpit-bezel rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #00ffff 0%, #00ffff ${leftPedal}%, #2a2a2a ${leftPedal}%, #2a2a2a 100%)`,
            }}
          />
        </div>

        {/* Right Pedal */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-gray-500">RIGHT PEDAL</span>
            <span className="text-xs font-mono text-display-cyan">
              {((rightPedal - 50) * 2).toFixed(0)}%
            </span>
          </div>
          <div className="relative h-16 bg-cockpit-bezel rounded-lg border-2 border-cockpit-panel overflow-hidden">
            {/* Track */}
            <div className="absolute inset-0 flex items-center px-2">
              <div className="w-full h-1 bg-gray-700 rounded" />
              <div className="absolute left-1/2 w-0.5 h-full bg-gray-600" />
            </div>

            {/* Pedal */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded border-2 border-gray-500 shadow-lg cursor-pointer transition-all hover:border-display-cyan"
              style={{
                left: `calc(${rightPedal}% - 24px)`,
                boxShadow: isDragging === 'right'
                  ? '0 0 20px rgba(0, 255, 255, 0.5)'
                  : '0 4px 6px rgba(0,0,0,0.3)',
              }}
              onMouseDown={() => setIsDragging('right')}
            >
              <div className="absolute inset-2 border border-gray-400 rounded opacity-50" />
            </div>
          </div>

          {/* Slider for precise control */}
          <input
            type="range"
            min="0"
            max="100"
            value={rightPedal}
            onChange={(e) => handlePedalPress('right', Number(e.target.value))}
            className="w-full mt-2 h-2 bg-cockpit-bezel rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #00ffff 0%, #00ffff ${rightPedal}%, #2a2a2a ${rightPedal}%, #2a2a2a 100%)`,
            }}
          />
        </div>
      </div>

      {/* Readouts */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        <div className="bg-cockpit-bezel rounded p-2 text-center">
          <div className="text-gray-500 text-[10px] font-mono mb-1">YAW</div>
          <div className={`font-mono text-sm font-bold ${Math.abs(yaw) > 20 ? 'text-display-amber' : 'text-display-green'
            }`}>
            {yaw >= 0 ? '+' : ''}{yaw.toFixed(1)}°
          </div>
        </div>
        <div className="bg-cockpit-bezel rounded p-2 text-center">
          <button
            onClick={resetPedals}
            className="w-full h-full text-xs font-mono text-display-cyan hover:bg-cockpit-panel transition-colors rounded"
          >
            RESET CENTER
          </button>
        </div>
      </div>

      {/* Status */}
      <div className="text-xs font-mono text-gray-500">
        {Math.abs(yaw) > 1 ? (
          <span className="text-display-cyan">
            ● DEFLECTED {yaw > 0 ? 'RIGHT' : 'LEFT'}
          </span>
        ) : (
          <span>○ CENTERED</span>
        )}
      </div>
    </div>
  );
}
