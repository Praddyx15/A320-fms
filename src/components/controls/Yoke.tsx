import React, { useState, useRef, useEffect } from 'react';
import { useFMSStore } from '@/state/store';
import { soundSystem } from '@/lib/soundSystem';

export default function Yoke() {
  const { controlsState, setControlsState } = useFMSStore();
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const yokeRef = useRef<HTMLDivElement>(null);

  // Convert position to pitch and roll
  const maxDeflection = 60; // pixels
  const pitch = -(position.y / maxDeflection) * 15; // -15 to +15 degrees
  const roll = (position.x / maxDeflection) * 30; // -30 to +30 degrees

  useEffect(() => {
    // Update FMS store with control positions
    setControlsState({
      ...controlsState,
      pitch,
      roll,
    });
  }, [pitch, roll]);

  useEffect(() => {
    if (!isDragging) {
      // Return to center when released
      const interval = setInterval(() => {
        setPosition(prev => {
          const newX = prev.x * 0.85; // Damping factor
          const newY = prev.y * 0.85;

          if (Math.abs(newX) < 0.5 && Math.abs(newY) < 0.5) {
            clearInterval(interval);
            return { x: 0, y: 0 };
          }

          return { x: newX, y: newY };
        });
      }, 16); // ~60fps

      return () => clearInterval(interval);
    }
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    soundSystem.play('button-press');
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !yokeRef.current) return;

    const rect = yokeRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let newX = e.clientX - centerX;
    let newY = e.clientY - centerY;

    // Clamp to max deflection
    newX = Math.max(-maxDeflection, Math.min(maxDeflection, newX));
    newY = Math.max(-maxDeflection, Math.min(maxDeflection, newY));

    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      soundSystem.play('button-click');
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-cockpit-panel rounded-lg border-2 border-cockpit-bezel">
      {/* Title */}
      <div className="text-display-cyan font-mono text-sm font-bold tracking-wider">
        YOKE CONTROL
      </div>

      {/* Yoke Visual */}
      <div
        ref={yokeRef}
        className="relative w-48 h-48 bg-cockpit-bezel rounded-full border-4 border-cockpit-panel shadow-inner cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
      >
        {/* Center crosshair */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-1 h-full bg-gray-700" />
          <div className="absolute w-full h-1 bg-gray-700" />
        </div>

        {/* Yoke handle */}
        <div
          className="absolute w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full border-4 border-gray-600 shadow-lg transition-shadow"
          style={{
            left: `calc(50% + ${position.x}px - 24px)`,
            top: `calc(50% + ${position.y}px - 24px)`,
            boxShadow: isDragging
              ? '0 0 20px rgba(0, 255, 255, 0.5), inset 0 2px 4px rgba(0,0,0,0.5)'
              : 'inset 0 2px 4px rgba(0,0,0,0.5)',
          }}
        >
          {/* Grip texture */}
          <div className="absolute inset-2 rounded-full border-2 border-gray-500 opacity-50" />
        </div>

        {/* Position indicators */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 font-mono">
          PULL
        </div>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-500 font-mono">
          PUSH
        </div>
        <div className="absolute top-1/2 -left-10 -translate-y-1/2 text-xs text-gray-500 font-mono">
          L
        </div>
        <div className="absolute top-1/2 -right-10 -translate-y-1/2 text-xs text-gray-500 font-mono">
          R
        </div>
      </div>

      {/* Readouts */}
      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="bg-cockpit-bezel rounded p-2 text-center">
          <div className="text-gray-500 text-[10px] font-mono mb-1">PITCH</div>
          <div className={`font-mono text-sm font-bold ${Math.abs(pitch) > 10 ? 'text-display-amber' : 'text-display-green'
            }`}>
            {pitch >= 0 ? '+' : ''}{pitch.toFixed(1)}°
          </div>
        </div>
        <div className="bg-cockpit-bezel rounded p-2 text-center">
          <div className="text-gray-500 text-[10px] font-mono mb-1">ROLL</div>
          <div className={`font-mono text-sm font-bold ${Math.abs(roll) > 20 ? 'text-display-amber' : 'text-display-green'
            }`}>
            {roll >= 0 ? '+' : ''}{roll.toFixed(1)}°
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="text-xs font-mono text-gray-500">
        {isDragging ? (
          <span className="text-display-cyan">● ACTIVE</span>
        ) : (
          <span>○ CENTERED</span>
        )}
      </div>
    </div>
  );
}
