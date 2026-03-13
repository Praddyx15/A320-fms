
import React from "react";
import { cn } from "@/lib/utils";
import { FlightData } from "./FlightSetupForm";

interface PrimaryFlightDisplayProps {
  className?: string;
  flightData?: FlightData;
  flightMode: string;
}

const PrimaryFlightDisplay: React.FC<PrimaryFlightDisplayProps> = ({ 
  className, 
  flightData,
  flightMode
}) => {
  // Simulated flight data values (would come from actual flight simulation)
  const altitude = 32000; // feet
  const speed = 270; // knots
  const heading = 284; // degrees
  const verticalSpeed = 0; // feet per minute
  const pitch = 2.5; // degrees
  const roll = -1.2; // degrees
  const isAutopilotEngaged = flightMode !== "man";

  return (
    <div className={cn(
      "bg-black text-white font-mono border-2 border-gray-700 p-1 rounded-sm relative",
      className
    )}>
      <div className="absolute inset-0 bg-black/90 mix-blend-overlay pointer-events-none" />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Mode annunciations */}
        <div className="flex justify-between text-xs mb-1 border-b border-blue-500/30 pb-1">
          <div className="flex space-x-2">
            <span className={cn(
              "px-1", 
              isAutopilotEngaged ? "bg-green-500 text-black" : "text-gray-400"
            )}>
              A/P
            </span>
            <span className={cn(
              "px-1", 
              flightMode === "crz" ? "bg-green-500 text-black" : "text-gray-400"
            )}>
              CRZ
            </span>
            <span className={cn(
              "px-1", 
              flightMode === "clb" ? "bg-green-500 text-black" : "text-gray-400"
            )}>
              CLB
            </span>
            <span className={cn(
              "px-1", 
              flightMode === "des" ? "bg-green-500 text-black" : "text-gray-400"
            )}>
              DES
            </span>
          </div>
          <div className="text-cyan-400">{flightData?.cruiseAltitude || 320}00 FT</div>
        </div>
        
        {/* Main flight display area */}
        <div className="flex-1 relative">
          {/* Airspeed tape - left side */}
          <div className="absolute left-0 top-0 bottom-0 w-12 border-r border-white/30 flex flex-col items-center">
            <div className="text-sm text-cyan-300 w-full text-center border-b border-cyan-500/30">SPD</div>
            <div className="text-xl text-white font-bold mt-1">{speed}</div>
            <div className="text-xs text-cyan-400">KTS</div>
            {/* Speed tape markers */}
            <div className="flex-1 relative w-full mt-1">
              {[...Array(9)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-full flex justify-between items-center"
                  style={{ bottom: `${i * 11}%` }}
                >
                  <span className="text-xs">{Math.max(speed - 40 + (i * 10), 0)}</span>
                  <span className="w-2 h-px bg-white/70"></span>
                </div>
              ))}
              {/* Current speed indicator */}
              <div className="absolute left-0 w-full flex items-center" style={{ bottom: '44%' }}>
                <div className="w-full h-6 border-y-2 border-r-2 border-yellow-400 bg-black/70 flex items-center justify-start">
                  <span className="text-white ml-1 font-bold">{speed}</span>
                </div>
              </div>
              
              {/* Speed trend vector */}
              <div className="absolute left-2 w-1 bg-green-500" style={{ bottom: '44%', height: '20px' }}></div>
              
              {/* Speed limits */}
              <div className="absolute left-0 w-full" style={{ bottom: '65%' }}>
                <div className="w-5 h-1 bg-red-500"></div>
              </div>
              <div className="absolute left-0 w-full" style={{ bottom: '30%' }}>
                <div className="w-5 h-1 bg-amber-500"></div>
              </div>
            </div>
          </div>
          
          {/* Altitude tape - right side */}
          <div className="absolute right-0 top-0 bottom-0 w-14 border-l border-white/30 flex flex-col items-center">
            <div className="text-sm text-cyan-300 w-full text-center border-b border-cyan-500/30">ALT</div>
            <div className="text-xl text-white font-bold mt-1">{altitude}</div>
            <div className="text-xs text-cyan-400">FT</div>
            {/* Altitude tape markers */}
            <div className="flex-1 relative w-full mt-1">
              {[...Array(9)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute w-full flex justify-between items-center"
                  style={{ bottom: `${i * 11}%` }}
                >
                  <span className="w-2 h-px bg-white/70"></span>
                  <span className="text-xs">{altitude - 500 + (i * 100)}</span>
                </div>
              ))}
              {/* Current altitude indicator */}
              <div className="absolute right-0 w-full flex items-center justify-end" style={{ bottom: '44%' }}>
                <div className="w-full h-6 border-y-2 border-l-2 border-yellow-400 bg-black/70 flex items-center justify-end">
                  <span className="text-white mr-1 font-bold">{altitude}</span>
                </div>
              </div>
              
              {/* Altitude target bug */}
              <div className="absolute right-0 flex items-center" style={{ bottom: '60%' }}>
                <div className="text-xs text-magenta-500 mr-1">FL{flightData?.cruiseAltitude || 320}</div>
                <div className="w-3 h-3 border-2 border-magenta-500"></div>
              </div>
            </div>
            
            {/* Vertical speed indicator */}
            <div className="absolute right-0 h-full w-3 flex flex-col items-center justify-center">
              <div className="h-24 w-1 bg-white/20 relative">
                <div className="absolute w-full h-px bg-white/50 top-1/2"></div>
                <div className="absolute w-full h-px bg-white/30 top-1/4"></div>
                <div className="absolute w-full h-px bg-white/30 top-3/4"></div>
                <div 
                  className="absolute w-3 h-2 bg-white right-0 flex items-center justify-center"
                  style={{ bottom: `${50 + (verticalSpeed / 100)}%`, transform: 'translateY(1px)' }}
                ></div>
                <div className="absolute right-4 top-0 text-[8px] text-white">2</div>
                <div className="absolute right-4 bottom-0 text-[8px] text-white">2</div>
              </div>
            </div>
          </div>
          
          {/* Attitude indicator - center */}
          <div className="absolute left-14 right-16 top-0 bottom-0 flex flex-col items-center overflow-hidden">
            {/* Heading indicator */}
            <div className="w-full h-8 border-b border-white/30 flex flex-col items-center">
              <div className="text-sm text-cyan-300">HDG</div>
              <div className="w-full relative overflow-hidden">
                <div className="absolute left-0 right-0 flex justify-center">
                  {/* Heading display with compass graduations */}
                  <div className="relative">
                    <div 
                      className="flex items-end text-xs"
                      style={{ transform: `translateX(${-(heading % 360) + 180}px)` }}
                    >
                      {[...Array(72)].map((_, i) => (
                        <div 
                          key={i} 
                          className="flex flex-col items-center mx-[2.5px]"
                        >
                          {i % 3 === 0 && (
                            <span className="text-[8px] mb-px">
                              {i === 0 ? '360' : i === 9 ? '090' : i === 18 ? '180' : i === 27 ? '270' : (i / 3) * 30}
                            </span>
                          )}
                          <div 
                            className={cn(
                              "h-[6px] w-px bg-white/80",
                              i % 3 === 0 ? "h-3" : ""
                            )}
                          ></div>
                        </div>
                      ))}
                    </div>
                    {/* Current heading marker */}
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-yellow-400"></div>
                  </div>
                </div>
              </div>
              
              {/* Heading bug */}
              <div className="absolute top-5 left-1/2 ml-6 transform -translate-x-1/2">
                <div className="w-4 h-2 bg-magenta-500"></div>
              </div>
            </div>
            
            {/* Artificial horizon */}
            <div className="flex-1 w-full relative overflow-hidden">
              {/* Sky and ground */}
              <div 
                className="absolute inset-0 flex flex-col"
                style={{ 
                  transform: `rotate(${-roll}deg) translateY(${pitch * 4}px)`,
                  transformOrigin: 'center'
                }}
              >
                <div className="flex-1 bg-blue-900/80"></div>
                <div className="flex-1 bg-amber-900/70"></div>
              </div>
              
              {/* Pitch ladder */}
              <div 
                className="absolute inset-0"
                style={{ 
                  transform: `rotate(${-roll}deg) translateY(${pitch * 4}px)`,
                  transformOrigin: 'center'
                }}
              >
                {[-20, -15, -10, -5, 0, 5, 10, 15, 20].map((p) => (
                  <div 
                    key={p} 
                    className="absolute left-0 right-0 flex justify-center"
                    style={{ top: `${50 - (p * 3)}%` }}
                  >
                    <div className={cn(
                      "flex items-center",
                      p === 0 ? "w-24" : "w-16"
                    )}>
                      {p !== 0 && <span className="text-xs mr-1">{Math.abs(p)}</span>}
                      <div className={cn(
                        "h-px bg-white flex-1",
                        p === 0 ? "h-[2px]" : ""
                      )}></div>
                      {p !== 0 && <span className="text-xs ml-1">{Math.abs(p)}</span>}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Bank angle indicator */}
              <div className="absolute top-2 left-0 right-0 flex justify-center">
                <div className="relative w-32 h-8">
                  <div className="absolute inset-x-0 top-0 flex justify-center">
                    <div className="h-4 w-px bg-white"></div>
                  </div>
                  <div className="absolute left-2 top-2 transform -rotate-30 h-3 w-px bg-white/70"></div>
                  <div className="absolute right-2 top-2 transform rotate-30 h-3 w-px bg-white/70"></div>
                  <div className="absolute left-8 top-1 transform -rotate-10 h-2 w-px bg-white/70"></div>
                  <div className="absolute right-8 top-1 transform rotate-10 h-2 w-px bg-white/70"></div>
                  
                  {/* Current bank angle indicator */}
                  <div 
                    className="absolute top-0 left-1/2 -translate-x-1/2"
                    style={{ transform: `translateX(${roll * 1.2}px)` }}
                  >
                    <div className="w-3 h-3 border-2 border-t-0 border-white transform rotate-180"></div>
                  </div>
                </div>
              </div>
              
              {/* Static aircraft symbol */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-28 h-5 relative">
                  <div className="absolute left-0 w-7 h-[3px] bg-yellow-400"></div>
                  <div className="absolute right-0 w-7 h-[3px] bg-yellow-400"></div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 border-2 border-yellow-400"></div>
                </div>
              </div>
              
              {/* Flight director cues (if autopilot engaged) */}
              {isAutopilotEngaged && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 relative">
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-[3px] bg-magenta-500 opacity-80"></div>
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[3px] h-8 bg-magenta-500 opacity-80"></div>
                  </div>
                </div>
              )}
              
              {/* Flight mode annunciations */}
              <div className="absolute top-1 left-0 right-0 flex justify-center">
                <div className="bg-black/70 px-2 py-0.5 text-green-500 text-xs">
                  {flightMode === "crz" ? "CRUISE" : 
                   flightMode === "clb" ? "CLIMB" : 
                   flightMode === "des" ? "DESCENT" : 
                   flightMode === "app" ? "APPROACH" : "MANUAL"}
                </div>
              </div>
              
              {/* Autopilot status */}
              {isAutopilotEngaged && (
                <div className="absolute top-6 left-0 right-0 flex justify-center">
                  <div className="flex space-x-3">
                    <div className="bg-black/70 px-1 text-green-500 text-xs">AP1</div>
                    <div className="bg-black/70 px-1 text-green-500 text-xs">LNAV</div>
                    <div className="bg-black/70 px-1 text-green-500 text-xs">VNAV</div>
                  </div>
                </div>
              )}
              
              {/* Radio altitude (when below 2500 ft) */}
              <div className="absolute bottom-2 left-0 right-0 flex justify-center">
                <div className="bg-black/70 px-1 text-amber-500 text-xs">
                  {altitude < 2500 ? `RA ${Math.max(0, altitude - 50)} FT` : ""}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Status line */}
        <div className="mt-1 flex justify-between text-xs border-t border-blue-500/30 pt-1">
          <div className="text-green-400">
            QNH 1013
          </div>
          <div className="text-green-400">
            TAT -54°C
          </div>
          <div className="text-green-400">
            GS {speed - 15} KT
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrimaryFlightDisplay;
