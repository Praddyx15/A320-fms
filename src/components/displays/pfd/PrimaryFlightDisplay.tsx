import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useFMSStore } from "@/state/store";
import { useYokeInput, YokeInputData } from "@/components/controls/YokeInput";

interface PrimaryFlightDisplayProps {
  className?: string;
  updateRate?: number; // Hz, default 30
}

/**
 * PrimaryFlightDisplay - Optimized PFD with RAF-based rendering
 * Features:
 * - Batched updates via YokeInput
 * - Smoothed pitch/roll transformations
 * - GPU-accelerated CSS transforms
 * - Minimal re-renders
 */
const PrimaryFlightDisplay: React.FC<PrimaryFlightDisplayProps> = ({ 
  className,
  updateRate = 30 
}) => {
  const { flightData, flightPhase, controlsState, efisSettings } = useFMSStore();
  
  // Stable state for display values (updated via RAF)
  const [displayValues, setDisplayValues] = useState({
    pitch: controlsState.pitch,
    roll: controlsState.roll,
    ias: controlsState.ias,
    altitude: controlsState.altitude,
    heading: controlsState.heading,
    vsi: controlsState.vsi,
    mach: controlsState.mach,
    groundSpeed: controlsState.groundSpeed
  });
  
  // Refs for animated values to avoid re-renders
  const pitchRef = useRef<number>(controlsState.pitch);
  const rollRef = useRef<number>(controlsState.roll);
  const horizonRef = useRef<HTMLDivElement>(null);
  const pitchLadderRef = useRef<HTMLDivElement>(null);
  
  // Subscribe to yoke input
  const handleYokeInput = React.useCallback((data: YokeInputData) => {
    // Convert normalized (-100 to +100) to display degrees
    const pitchDegrees = (data.pitch / 100) * 30; // ±30° visual limit
    const rollDegrees = (data.roll / 100) * 67;   // ±67° visual limit
    
    pitchRef.current = pitchDegrees;
    rollRef.current = rollDegrees;
    
    // Apply CSS transforms directly (no React re-render)
    if (horizonRef.current) {
      const pitchScale = 3.5; // pixels per degree
      horizonRef.current.style.transform = 
        `rotate(${-rollDegrees}deg) translateY(${pitchDegrees * pitchScale}px)`;
    }
    
    if (pitchLadderRef.current) {
      const pitchScale = 3.5;
      pitchLadderRef.current.style.transform = 
        `rotate(${-rollDegrees}deg) translateY(${pitchDegrees * pitchScale}px)`;
    }
  }, []);
  
  useYokeInput(handleYokeInput, { 
    updateRate,
    smoothingAlpha: 0.2,
    pitchLimit: 30,
    rollLimit: 67 
  });
  
  // Smooth numeric displays using RAF
  useEffect(() => {
    let rafId: number;
    const targetValues = {
      ias: controlsState.ias,
      altitude: controlsState.altitude,
      heading: controlsState.heading,
      vsi: controlsState.vsi
    };
    
    const smoothNumbers = () => {
      setDisplayValues(prev => {
        const alpha = 0.15; // Smoothing factor
        return {
          ...prev,
          ias: prev.ias + (targetValues.ias - prev.ias) * alpha,
          altitude: prev.altitude + (targetValues.altitude - prev.altitude) * alpha,
          heading: prev.heading + (targetValues.heading - prev.heading) * alpha,
          vsi: prev.vsi + (targetValues.vsi - prev.vsi) * alpha
        };
      });
      
      rafId = requestAnimationFrame(smoothNumbers);
    };
    
    rafId = requestAnimationFrame(smoothNumbers);
    return () => cancelAnimationFrame(rafId);
  }, [controlsState.ias, controlsState.altitude, controlsState.heading, controlsState.vsi]);
  
  const {
    fdActive = false,
    ap1Active = false,
    ap2Active = false,
    athrActive = false,
    speedMode = "MANAGED",
    headingMode = "MANAGED",
    altitudeMode = "MANAGED",
  } = controlsState;

  const isAutopilotEngaged = ap1Active || ap2Active;

  // V-speeds
  const v1 = 138;
  const vr = 142;
  const v2 = 148;

  return (
    <div className={cn(
      "display-screen pfd-text relative overflow-hidden",
      "w-full h-full",
      className
    )}
    style={{ willChange: 'transform' }}
    >
      {/* Background with scanline */}
      <div className="absolute inset-0 bg-pfd-background" />
      <div className="scanline-effect absolute inset-0" />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* FMA (Flight Mode Annunciator) */}
        <div className="h-20 border-b border-display-white/20 px-3 py-1.5 bg-cockpit-dark/80 flex items-center justify-between">
          {/* Autothrust */}
          <div className="flex flex-col items-center min-w-[80px]">
            <div className={cn(
              "px-2 py-0.5 font-bold text-xs rounded-sm min-w-[60px] text-center",
              athrActive ? "bg-display-green text-black" : "text-display-white/40"
            )}>
              {athrActive ? "THR LVR" : "---"}
            </div>
            <div className="text-[9px] text-display-cyan mt-0.5">A/THR</div>
          </div>

          {/* Vertical Mode */}
          <div className="flex flex-col items-center min-w-[80px]">
            <div className={cn(
              "px-2 py-0.5 font-bold text-xs rounded-sm min-w-[60px] text-center",
              flightPhase === "climb" || flightPhase === "descent" 
                ? "bg-display-green text-black" 
                : "text-display-white/40"
            )}>
              {flightPhase === "climb" ? "CLB" : flightPhase === "descent" ? "DES" : "ALT"}
            </div>
            <div className="text-[9px] text-display-cyan mt-0.5">VERTICAL</div>
          </div>

          {/* Lateral Mode */}
          <div className="flex flex-col items-center min-w-[80px]">
            <div className={cn(
              "px-2 py-0.5 font-bold text-xs rounded-sm min-w-[60px] text-center",
              isAutopilotEngaged && headingMode === "MANAGED"
                ? "bg-display-green text-black"
                : headingMode === "SELECTED"
                ? "text-display-magenta font-bold"
                : "text-display-white/40"
            )}>
              {isAutopilotEngaged ? (headingMode === "MANAGED" ? "NAV" : "HDG") : "---"}
            </div>
            <div className="text-[9px] text-display-cyan mt-0.5">LATERAL</div>
          </div>

          {/* AP Status */}
          <div className="flex flex-col items-center min-w-[80px]">
            <div className={cn(
              "px-2 py-0.5 font-bold text-xs rounded-sm min-w-[60px] text-center",
              ap1Active || ap2Active ? "bg-display-white text-black" : "text-display-white/40"
            )}>
              {ap1Active ? "AP 1" : ap2Active ? "AP 2" : "---"}
            </div>
            <div className="text-[9px] text-display-cyan mt-0.5">STATUS</div>
          </div>

          {/* Approach */}
          <div className="flex flex-col items-center min-w-[80px]">
            <div className={cn(
              "px-2 py-0.5 font-bold text-xs rounded-sm min-w-[60px] text-center",
              flightPhase === "approach" || flightPhase === "landing" 
                ? "bg-display-green text-black" 
                : "text-display-white/40"
            )}>
              {flightPhase === "approach" || flightPhase === "landing" ? "CAT 3" : "---"}
            </div>
            <div className="text-[9px] text-display-cyan mt-0.5">APPR</div>
          </div>
        </div>

        {/* Main Display Area */}
        <div className="flex-1 relative">
          {/* LEFT: Airspeed Tape */}
          <div className="absolute left-0 top-0 bottom-20 w-16 flex flex-col">
            <div className="h-8 flex items-center justify-center border-b border-display-white/20">
              <span className="text-xs text-display-cyan font-semibold">SPD</span>
            </div>

            <div className="flex-1 relative overflow-hidden bg-black/60">
              {/* Speed Tape Markings */}
              {[...Array(25)].map((_, i) => {
                const speed = Math.floor(displayValues.ias / 10) * 10 - 120 + (i * 10);
                if (speed < 50 || speed > 500) return null;
                
                const offset = ((speed - displayValues.ias) / 160) * 100;
                
                return (
                  <div 
                    key={i}
                    className="absolute w-full flex items-center px-1.5"
                    style={{ 
                      top: `calc(50% - ${offset}%)`,
                      transform: 'translateY(-50%)',
                      transition: 'top 0.3s ease-out'
                    }}
                  >
                    <span className="text-[11px] text-display-white font-mono">{speed}</span>
                    <div className="flex-1 h-px bg-display-white/60 ml-1"></div>
                  </div>
                );
              })}
              
              {/* V-Speeds */}
              {[
                { value: v1, label: 'V1' },
                { value: vr, label: 'VR' },
                { value: v2, label: 'V2' }
              ].map(({ value, label }) => (
                <div 
                  key={label}
                  className="absolute left-0 w-full h-0.5 bg-display-cyan transition-all duration-300"
                  style={{ 
                    top: `calc(50% - ${((value - displayValues.ias) / 160) * 100}%)`,
                    display: value > 50 ? 'block' : 'none'
                  }}
                >
                  <span className="absolute -left-6 -top-1.5 text-[9px] text-display-cyan font-bold">
                    {label}
                  </span>
                </div>
              ))}

              {/* Current Speed Box */}
              <div className="absolute left-0 w-full top-1/2 -translate-y-1/2">
                <div className="bg-black border-2 border-display-amber h-9 flex items-center justify-end pr-1.5">
                  <span className="text-display-white text-xl font-bold font-mono tabular-nums">
                    {Math.round(displayValues.ias)}
                  </span>
                </div>
              </div>
            </div>

            {/* Mach Number */}
            <div className="h-7 border-t border-display-white/20 bg-black/60 flex items-center justify-center">
              <span className="text-[11px] text-display-green font-mono">
                .{Math.floor(controlsState.mach * 100).toString().padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* RIGHT: Altitude Tape */}
          <div className="absolute right-0 top-0 bottom-20 w-20 flex flex-col">
            <div className="h-8 flex items-center justify-center border-b border-display-white/20">
              <span className="text-xs text-display-cyan font-semibold">ALT</span>
            </div>

            <div className="flex-1 relative overflow-hidden bg-black/60">
              {/* Altitude Markings */}
              {[...Array(25)].map((_, i) => {
                const alt = Math.floor(displayValues.altitude / 100) * 100 - 1200 + (i * 100);
                if (alt < -500) return null;
                
                const offset = ((alt - displayValues.altitude) / 2000) * 100;
                const isMajor = alt % 500 === 0;
                
                return (
                  <div 
                    key={i}
                    className="absolute w-full flex items-center justify-end px-1.5"
                    style={{ 
                      top: `calc(50% - ${offset}%)`,
                      transform: 'translateY(-50%)',
                      transition: 'top 0.3s ease-out'
                    }}
                  >
                    <div className="flex-1 h-px bg-display-white/60 mr-1"></div>
                    <span className={cn(
                      "font-mono",
                      isMajor ? "text-[11px] text-display-white" : "text-[9px] text-display-white/60"
                    )}>
                      {isMajor ? alt : ''}
                    </span>
                  </div>
                );
              })}

              {/* Selected Altitude Bug */}
              <div 
                className="absolute right-0 flex items-center transition-all duration-300"
                style={{ 
                  top: `calc(50% - ${((controlsState.selectedAltitude - displayValues.altitude) / 2000) * 100}%)`,
                }}
              >
                <span className={cn(
                  "text-[10px] font-bold mr-1",
                  altitudeMode === "MANAGED" ? "text-display-cyan" : "text-display-magenta"
                )}>
                  {controlsState.selectedAltitude}
                </span>
                <div className={cn(
                  "w-4 h-4 border-2",
                  altitudeMode === "MANAGED" ? "border-display-cyan" : "border-display-magenta"
                )}></div>
              </div>

              {/* Current Altitude Box */}
              <div className="absolute right-0 w-full top-1/2 -translate-y-1/2">
                <div className="bg-black border-2 border-display-amber h-9 flex items-center justify-center">
                  <span className="text-display-white text-xl font-bold font-mono tabular-nums">
                    {Math.round(displayValues.altitude)}
                  </span>
                </div>
              </div>
            </div>

            {/* QNH */}
            <div className="h-7 border-t border-display-white/20 bg-black/60 flex items-center justify-center">
              <span className="text-[10px] text-display-cyan font-mono">{efisSettings.qnh || 1013}</span>
            </div>
          </div>

          {/* VSI */}
          <div className="absolute right-20 top-16 h-40 w-6 flex items-center justify-center">
            <div className="h-full w-1.5 bg-display-white/20 relative rounded-full">
              <div className="absolute w-full h-0.5 bg-display-white top-1/2 -translate-y-1/2"></div>
              <div 
                className={cn(
                  "absolute w-4 h-1 -left-1 rounded-full transition-all duration-200",
                  displayValues.vsi > 0 ? "bg-display-green" : displayValues.vsi < 0 ? "bg-display-amber" : "bg-display-white"
                )}
                style={{ 
                  top: `calc(50% - ${Math.max(-100, Math.min(100, displayValues.vsi / 30))}%)`,
                }}
              ></div>
            </div>
            {displayValues.vsi !== 0 && Math.abs(displayValues.vsi) > 50 && (
              <div className={cn(
                "absolute -right-8 top-1/2 -translate-y-1/2 text-[10px] font-mono",
                displayValues.vsi > 0 ? "text-display-green" : "text-display-amber"
              )}>
                {displayValues.vsi > 0 ? '+' : ''}{Math.round(displayValues.vsi / 100) * 100}
              </div>
            )}
          </div>

          {/* CENTER: Attitude Indicator */}
          <div className="absolute left-16 right-20 top-0 bottom-20 flex flex-col overflow-hidden">
            <div className="flex-1 relative overflow-hidden">
              {/* Sky and Ground - GPU accelerated */}
              <div 
                ref={horizonRef}
                className="absolute inset-0 flex flex-col"
                style={{ 
                  transformOrigin: 'center',
                  willChange: 'transform'
                }}
              >
                <div className="flex-1 bg-pfd-sky"></div>
                <div className="h-1 bg-gradient-to-b from-display-white to-transparent"></div>
                <div className="flex-1 bg-pfd-ground"></div>
              </div>

              {/* Pitch Ladder */}
              <div 
                ref={pitchLadderRef}
                className="absolute inset-0 pointer-events-none"
                style={{ 
                  transformOrigin: 'center',
                  willChange: 'transform'
                }}
              >
                {[-30, -25, -20, -15, -10, -5, 5, 10, 15, 20, 25, 30].map((p) => (
                  <div 
                    key={p}
                    className="absolute left-0 right-0 flex justify-center"
                    style={{ top: `calc(50% - ${p * 3.5}px)` }}
                  >
                    <div className="flex items-center">
                      <span className="text-[11px] font-bold text-display-white mr-2 font-mono">
                        {Math.abs(p)}
                      </span>
                      <div className={cn(
                        "bg-display-white",
                        p > 0 ? "w-16 h-0.5" : "w-20 h-0.5"
                      )}></div>
                      <span className="text-[11px] font-bold text-display-white ml-2 font-mono">
                        {Math.abs(p)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bank Angle Indicator */}
              <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none">
                <svg width="200" height="40" className="overflow-visible">
                  {[-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60].map((angle) => {
                    const isMajor = Math.abs(angle) % 30 === 0;
                    const lineLength = isMajor ? 12 : 8;
                    return (
                      <line
                        key={angle}
                        x1="100"
                        y1="10"
                        x2="100"
                        y2={10 + lineLength}
                        stroke="white"
                        strokeWidth={isMajor ? "2" : "1"}
                        transform={`rotate(${angle}, 100, 10)`}
                      />
                    );
                  })}
                  <polygon
                    points="100,2 95,10 105,10"
                    fill="#f59e0b"
                    transform={`rotate(${rollRef.current}, 100, 10)`}
                  />
                  <polygon points="100,22 95,30 105,30" fill="white" />
                </svg>
              </div>

              {/* Aircraft Symbol (Fixed) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg width="140" height="8" className="overflow-visible">
                  <rect x="0" y="3" width="50" height="2" fill="#f59e0b" />
                  <rect x="90" y="3" width="50" height="2" fill="#f59e0b" />
                  <rect x="65" y="0" width="10" height="8" fill="none" stroke="#f59e0b" strokeWidth="2" />
                </svg>
              </div>

              {/* Flight Director */}
              {fdActive && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="absolute w-1 h-24 bg-display-magenta" style={{ left: 'calc(50% + 10px)' }}></div>
                  <div className="absolute h-1 w-24 bg-display-magenta" style={{ top: 'calc(50% - 5px)' }}></div>
                </div>
              )}
            </div>
          </div>

          {/* BOTTOM: Heading */}
          <div className="absolute left-0 right-0 bottom-0 h-20 border-t border-display-white/20 bg-black/60">
            <div className="h-full flex flex-col items-center justify-center">
              <div className="text-xs text-display-cyan font-semibold mb-1">HDG</div>
              <div className="bg-black border-2 border-display-amber px-3 py-1 mb-1">
                <span className="text-display-white text-2xl font-bold font-mono tabular-nums">
                  {Math.round(displayValues.heading).toString().padStart(3, '0')}°
                </span>
              </div>
              
              {/* Heading Tape */}
              <div className="relative w-64 h-6 overflow-hidden">
                <div className="absolute inset-0 flex items-center">
                  {[...Array(37)].map((_, i) => {
                    const hdg = (Math.floor(displayValues.heading / 10) * 10 - 180 + (i * 10) + 360) % 360;
                    const offset = ((hdg - displayValues.heading + 180) % 360 - 180) * 2;
                    
                    return (
                      <div
                        key={i}
                        className="absolute flex flex-col items-center"
                        style={{ 
                          left: `calc(50% + ${offset}px)`,
                          transform: 'translateX(-50%)',
                          transition: 'left 0.3s ease-out'
                        }}
                      >
                        <div className="w-px h-2 bg-display-white"></div>
                        <span className="text-[9px] text-display-white font-mono mt-0.5">
                          {hdg.toString().padStart(3, '0')}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-6 border-t-display-amber"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="h-8 border-t border-display-white/20 bg-black/60 px-4 flex items-center justify-between text-xs">
          <span className="text-display-cyan">QNH: {efisSettings.qnh}</span>
          <span className="text-display-green">TAT: -45°C</span>
          <span className="text-display-green">GS: {Math.round(displayValues.groundSpeed)} KT</span>
          {displayValues.altitude < 2500 && (
            <span className="text-display-amber">RA: {Math.round(displayValues.altitude)} FT</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrimaryFlightDisplay;
