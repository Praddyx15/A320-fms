import React, { useEffect, useState } from 'react';
import { Monitor, RotateCw } from 'lucide-react';

export const OrientationLock: React.FC = () => {
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      const portrait = window.innerHeight > window.innerWidth;
      setIsPortrait(portrait);
    };

    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    
    return () => window.removeEventListener('resize', checkOrientation);
  }, []);

  if (!isPortrait) return null;

  return (
    <div className="fixed inset-0 bg-cockpit-background z-[9999] flex items-center justify-center p-8">
      <div className="bg-cockpit-panel border-2 border-display-amber rounded-lg p-8 max-w-md text-center space-y-6 animate-fade-in">
        <div className="flex justify-center">
          <div className="relative">
            <Monitor className="h-24 w-24 text-display-amber" />
            <RotateCw className="h-12 w-12 text-display-cyan absolute -right-4 -bottom-4 animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h2 className="text-display-amber font-fms-display text-xl">
            DESKTOP MODE ONLY
          </h2>
          <p className="text-display-white text-sm leading-relaxed">
            Please use landscape orientation or a laptop/desktop computer.
          </p>
          <p className="text-display-cyan text-xs">
            This FMS trainer is optimized for desktop landscape view with minimum resolution of 1366×768.
          </p>
        </div>

        <div className="pt-4 border-t border-cockpit-bezel">
          <p className="text-display-white/70 text-xs">
            Orientation locked for professional training environment
          </p>
        </div>
      </div>
    </div>
  );
};
