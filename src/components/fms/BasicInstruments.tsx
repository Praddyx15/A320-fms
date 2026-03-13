
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { ArrowUp, Compass, Gauge, Navigation2, Plane, Wind } from "lucide-react";

interface BasicInstrumentsProps {
  className?: string;
  flightData?: any;
}

const BasicInstruments: React.FC<BasicInstrumentsProps> = ({ 
  className,
  flightData
}) => {
  // Simulated flight data
  const altitude = 32000; // feet
  const speed = 270; // knots
  const heading = 284; // degrees
  const verticalSpeed = 0; // feet per minute
  const pitch = 2.5; // degrees
  const roll = -1.2; // degrees
  
  return (
    <Card className={`${className} border-blue-800`}>
      <CardHeader className="bg-blue-800 text-white py-2 px-4">
        <CardTitle className="text-sm font-bold">Basic Flight Instruments</CardTitle>
      </CardHeader>
      <CardContent className="p-3 bg-gray-900 grid grid-cols-3 gap-3">
        {/* Airspeed Indicator */}
        <div className="bg-black border border-gray-700 rounded-sm p-2 flex flex-col items-center">
          <div className="text-cyan-400 text-xs mb-2 font-semibold">AIRSPEED</div>
          <div className="relative w-24 h-24 rounded-full border-2 border-gray-600 flex items-center justify-center">
            <div className="w-full h-full rounded-full flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-2xl text-white font-bold">{speed}</div>
              </div>
              <div className="absolute bottom-7 w-full text-center">
                <div className="text-cyan-300 text-xs">KTS</div>
              </div>
              <div className="absolute w-1 h-8 bg-yellow-400 bottom-12 left-1/2 transform -translate-x-1/2"></div>
            </div>
          </div>
          <div className="mt-1 flex items-center justify-center">
            <Gauge className="h-3 w-3 text-cyan-400 mr-1" />
            <span className="text-xs text-white">IAS</span>
          </div>
        </div>
        
        {/* Attitude Indicator */}
        <div className="bg-black border border-gray-700 rounded-sm p-2 flex flex-col items-center">
          <div className="text-cyan-400 text-xs mb-2 font-semibold">ATTITUDE</div>
          <div className="relative w-24 h-24 rounded-full border-2 border-gray-600 overflow-hidden">
            <div 
              className="absolute w-full h-full"
              style={{ 
                transform: `rotate(${-roll}deg)`,
                transformOrigin: 'center' 
              }}
            >
              <div 
                className="absolute w-full h-200% flex flex-col"
                style={{ 
                  top: `${50 - (pitch * 2)}%`,
                }}
              >
                <div className="flex-1 bg-blue-900/60"></div>
                <div className="flex-1 bg-brown-900/60"></div>
              </div>
              <div className="absolute w-full top-1/2 border-t-2 border-white"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-2 relative">
                <div className="absolute left-0 w-5 h-2 border-2 border-yellow-400"></div>
                <div className="absolute right-0 w-5 h-2 border-2 border-yellow-400"></div>
                <div className="absolute left-1/2 top-1/2 w-2 h-2 bg-yellow-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>
            </div>
          </div>
          <div className="mt-1 flex items-center justify-center">
            <Plane className="h-3 w-3 text-cyan-400 mr-1" />
            <span className="text-xs text-white">AI</span>
          </div>
        </div>
        
        {/* Altimeter */}
        <div className="bg-black border border-gray-700 rounded-sm p-2 flex flex-col items-center">
          <div className="text-cyan-400 text-xs mb-2 font-semibold">ALTIMETER</div>
          <div className="relative w-24 h-24 rounded-full border-2 border-gray-600 flex items-center justify-center">
            <div className="w-full h-full rounded-full flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <div className="text-xl text-white font-bold">{altitude}</div>
                <div className="text-cyan-300 text-xs">FEET</div>
              </div>
              <div className="absolute w-full h-full">
                <div className="absolute top-4 left-1/2 w-1 h-3 bg-white transform -translate-x-1/2"></div>
                <div className="absolute right-4 top-1/2 w-3 h-1 bg-white transform -translate-y-1/2"></div>
                <div className="absolute bottom-4 left-1/2 w-1 h-3 bg-white transform -translate-x-1/2"></div>
                <div className="absolute left-4 top-1/2 w-3 h-1 bg-white transform -translate-y-1/2"></div>
              </div>
            </div>
          </div>
          <div className="mt-1 flex items-center justify-center">
            <ArrowUp className="h-3 w-3 text-cyan-400 mr-1" />
            <span className="text-xs text-white">ALT</span>
          </div>
        </div>
        
        {/* Turn Coordinator */}
        <div className="bg-black border border-gray-700 rounded-sm p-2 flex flex-col items-center">
          <div className="text-cyan-400 text-xs mb-2 font-semibold">TURN COORD</div>
          <div className="relative w-24 h-24 rounded-full border-2 border-gray-600 flex items-center justify-center">
            <div className="w-full h-full rounded-full">
              <div className="absolute w-full h-1 bg-gray-500 top-1/2 transform -translate-y-1/2"></div>
              <div className="absolute w-1 h-6 bg-white left-1/2 transform -translate-x-1/2 top-3"></div>
              <div 
                className="absolute w-16 h-3 bg-yellow-400 left-1/2 bottom-9 transform -translate-x-1/2"
                style={{ 
                  transform: `translateX(-50%) rotate(${roll}deg)`,
                  transformOrigin: 'center bottom' 
                }}
              >
              </div>
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-black border-2 border-white"></div>
            </div>
          </div>
          <div className="mt-1 flex items-center justify-center">
            <Navigation2 className="h-3 w-3 text-cyan-400 mr-1" />
            <span className="text-xs text-white">TC</span>
          </div>
        </div>
        
        {/* Heading Indicator */}
        <div className="bg-black border border-gray-700 rounded-sm p-2 flex flex-col items-center">
          <div className="text-cyan-400 text-xs mb-2 font-semibold">HEADING</div>
          <div className="relative w-24 h-24 rounded-full border-2 border-gray-600 flex items-center justify-center overflow-hidden">
            <div 
              className="absolute w-48 h-48 rounded-full"
              style={{ 
                transform: `rotate(${-heading}deg)`,
                transformOrigin: 'center',
                backgroundImage: 'conic-gradient(from 0deg, rgba(50,50,50,0.8) 0%, rgba(30,30,30,0.8) 50%, rgba(50,50,50,0.8) 100%)',
              }}
            >
              {[...Array(36)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute w-1 h-4 bg-white top-0 left-1/2 transform -translate-x-1/2"
                  style={{ 
                    transform: `translateX(-50%) rotate(${i * 10}deg)`,
                    transformOrigin: 'center 24px', 
                  }}
                >
                  {i % 3 === 0 && (
                    <div 
                      className="absolute top-5 left-1/2 transform -translate-x-1/2 text-white text-[8px] font-bold"
                      style={{ 
                        transform: `translateX(-50%) rotate(${-i * 10}deg)`,
                      }}
                    >
                      {i === 0 ? 'N' : i === 9 ? 'E' : i === 18 ? 'S' : i === 27 ? 'W' : i / 3 * 30}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-6 border-l-transparent border-r-transparent border-b-yellow-400"></div>
          </div>
          <div className="mt-1 flex items-center justify-center">
            <Compass className="h-3 w-3 text-cyan-400 mr-1" />
            <span className="text-xs text-white">HDG</span>
          </div>
        </div>
        
        {/* Vertical Speed Indicator */}
        <div className="bg-black border border-gray-700 rounded-sm p-2 flex flex-col items-center">
          <div className="text-cyan-400 text-xs mb-2 font-semibold">VERTICAL SPEED</div>
          <div className="relative w-24 h-24 rounded-full border-2 border-gray-600 flex items-center justify-center">
            <div className="w-full h-full rounded-full">
              <div className="absolute w-full h-1 bg-gray-500 top-1/2 transform -translate-y-1/2"></div>
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-[8px] text-white">UP</div>
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-[8px] text-white">DOWN</div>
              <div className="absolute left-8 top-1/2 transform -translate-y-1/2 text-[8px] text-white">0</div>
              <div 
                className="absolute w-1 h-12 bg-yellow-400 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{ 
                  transform: `translate(-50%, -50%) rotate(${verticalSpeed / 100}deg)`,
                  transformOrigin: 'center center' 
                }}
              ></div>
            </div>
          </div>
          <div className="mt-1 flex items-center justify-center">
            <Wind className="h-3 w-3 text-cyan-400 mr-1" />
            <span className="text-xs text-white">VSI</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BasicInstruments;
