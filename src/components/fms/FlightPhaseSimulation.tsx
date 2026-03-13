
import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { Plane, Wind, Navigation, Clock, AlertTriangle, Cloud, Gauge } from "lucide-react";
import { useToast } from "../ui/use-toast";

export type FlightPhase = 'pre-flight' | 'taxi' | 'takeoff' | 'climb' | 'cruise' | 'descent' | 'approach' | 'landing' | 'post-flight';

interface FlightPhaseSimulationProps {
  currentPhase: FlightPhase;
  onPhaseChange: (phase: FlightPhase) => void;
  flightData?: any;
  className?: string;
}

const FlightPhaseSimulation: React.FC<FlightPhaseSimulationProps> = ({
  currentPhase,
  onPhaseChange,
  flightData,
  className
}) => {
  const { toast } = useToast();
  const [envConditions, setEnvConditions] = useState({
    altitude: 0,
    speed: 0,
    temperature: 15,
    visibility: 10
  });
  
  // Flight phases in order
  const phases: FlightPhase[] = [
    'pre-flight', 
    'taxi', 
    'takeoff', 
    'climb', 
    'cruise', 
    'descent', 
    'approach', 
    'landing', 
    'post-flight'
  ];
  
  // Phase descriptions and data
  const phaseInfo = {
    'pre-flight': {
      title: 'Pre-Flight',
      description: 'Complete checklist and prepare aircraft',
      icon: <Clock className="w-5 h-5 text-blue-400" />,
      time: '25 min',
      altitude: '0 ft',
      speed: '0 kts'
    },
    'taxi': {
      title: 'Taxi',
      description: 'Taxi to runway, set takeoff configuration',
      icon: <Plane className="w-5 h-5 text-blue-400" />,
      time: '15 min',
      altitude: '0 ft',
      speed: '15 kts'
    },
    'takeoff': {
      title: 'Takeoff',
      description: 'Apply thrust, rotate, and initial climb',
      icon: <Plane className="w-5 h-5 text-green-400 rotate-45" />,
      time: '5 min',
      altitude: '0-1500 ft',
      speed: 'V1/VR/V2'
    },
    'climb': {
      title: 'Climb',
      description: 'Climb to cruise altitude',
      icon: <Plane className="w-5 h-5 text-green-400 rotate-45" />,
      time: '25 min',
      altitude: 'FL100-FL350',
      speed: '250-280 kts'
    },
    'cruise': {
      title: 'Cruise',
      description: 'Maintain cruise altitude and speed',
      icon: <Plane className="w-5 h-5 text-green-400" />,
      time: '90 min',
      altitude: `FL${flightData?.cruiseAltitude || 350}`,
      speed: 'M0.78'
    },
    'descent': {
      title: 'Descent',
      description: 'Begin descent to approach altitude',
      icon: <Plane className="w-5 h-5 text-amber-400 -rotate-45" />,
      time: '20 min',
      altitude: 'FL350-FL100',
      speed: '280-250 kts'
    },
    'approach': {
      title: 'Approach',
      description: 'Configure for landing, follow approach path',
      icon: <Plane className="w-5 h-5 text-amber-400 -rotate-45" />,
      time: '15 min',
      altitude: '10000-3000 ft',
      speed: '220-180 kts'
    },
    'landing': {
      title: 'Landing',
      description: 'Final approach, touchdown, and rollout',
      icon: <Plane className="w-5 h-5 text-red-400 -rotate-45" />,
      time: '5 min',
      altitude: '3000-0 ft',
      speed: '180-140 kts'
    },
    'post-flight': {
      title: 'Post-Flight',
      description: 'Shutdown procedures and securing aircraft',
      icon: <Clock className="w-5 h-5 text-blue-400" />,
      time: '20 min',
      altitude: '0 ft',
      speed: '0 kts'
    }
  };
  
  // Get the index of the current phase
  const currentPhaseIndex = phases.indexOf(currentPhase);
  
  // Calculate progress percentage through flight
  const flightProgress = Math.round(((currentPhaseIndex) / (phases.length - 1)) * 100);
  
  // Update environmental conditions based on phase
  useEffect(() => {
    const updateEnv = () => {
      switch(currentPhase) {
        case 'pre-flight':
        case 'taxi':
          setEnvConditions({ altitude: 0, speed: currentPhase === 'taxi' ? 15 : 0, temperature: 15, visibility: 10 });
          break;
        case 'takeoff':
          setEnvConditions({ altitude: 1500, speed: 150, temperature: 15, visibility: 10 });
          break;
        case 'climb':
          setEnvConditions({ altitude: 20000, speed: 280, temperature: 0, visibility: 10 });
          break;
        case 'cruise':
          setEnvConditions({ 
            altitude: Number(flightData?.cruiseAltitude || 350) * 100, 
            speed: 450, 
            temperature: -45, 
            visibility: 10 
          });
          break;
        case 'descent':
          setEnvConditions({ altitude: 15000, speed: 280, temperature: -10, visibility: 10 });
          break;
        case 'approach':
          setEnvConditions({ altitude: 5000, speed: 200, temperature: 10, visibility: 10 });
          break;
        case 'landing':
          setEnvConditions({ altitude: 1000, speed: 140, temperature: 15, visibility: 10 });
          break;
        case 'post-flight':
          setEnvConditions({ altitude: 0, speed: 0, temperature: 15, visibility: 10 });
          break;
      }
    };
    
    updateEnv();
  }, [currentPhase, flightData]);

  // Handler for moving to next phase
  const handleNextPhase = () => {
    if (currentPhaseIndex < phases.length - 1) {
      const nextPhase = phases[currentPhaseIndex + 1];
      onPhaseChange(nextPhase);
      
      toast({
        title: `Entering ${phaseInfo[nextPhase].title} Phase`,
        description: phaseInfo[nextPhase].description,
      });
    }
  };
  
  // Handler for moving to previous phase
  const handlePreviousPhase = () => {
    if (currentPhaseIndex > 0) {
      const prevPhase = phases[currentPhaseIndex - 1];
      onPhaseChange(prevPhase);
      
      toast({
        title: `Returning to ${phaseInfo[prevPhase].title} Phase`,
        description: phaseInfo[prevPhase].description,
      });
    }
  };

  return (
    <Card className={`${className} border-blue-800`}>
      <CardHeader className="bg-blue-800 text-white py-2 px-4">
        <CardTitle className="text-sm font-bold flex justify-between items-center">
          <span>Flight Phase: {phaseInfo[currentPhase].title}</span>
          <span className="text-xs bg-blue-900 px-2 py-1 rounded">
            Est. Time: {phaseInfo[currentPhase].time}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3 bg-gray-900">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center">
            {phaseInfo[currentPhase].icon}
            <span className="ml-2 text-white text-sm">{phaseInfo[currentPhase].description}</span>
          </div>
          
          <div className="flex items-center gap-4">
            {currentPhase === 'climb' || currentPhase === 'cruise' || currentPhase === 'descent' ? (
              <div className="flex items-center text-xs text-cyan-300">
                <Wind className="w-4 h-4 mr-1" />
                <span>FL{flightData?.cruiseAltitude || 320}</span>
              </div>
            ) : (
              <div className="flex items-center text-xs text-amber-300">
                <Navigation className="w-4 h-4 mr-1" />
                <span>{currentPhase === 'pre-flight' || currentPhase === 'taxi' || currentPhase === 'takeoff' ? 
                  flightData?.departure : 
                  flightData?.destination || 'LFPG'}</span>
              </div>
            )}
            
            <div className="flex items-center text-xs text-cyan-300">
              <Gauge className="w-4 h-4 mr-1" />
              <span>{envConditions.speed} KTS</span>
            </div>
            
            <div className="flex items-center text-xs text-cyan-300">
              <Cloud className="w-4 h-4 mr-1" />
              <span>ISA{envConditions.temperature > 0 ? '+' : ''}{envConditions.temperature}°</span>
            </div>
          </div>
        </div>
        
        {/* Progress bar for flight progress */}
        <div className="mb-3">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>{flightData?.departure || 'KJFK'}</span>
            <span>Flight Progress</span>
            <span>{flightData?.destination || 'LFPG'}</span>
          </div>
          <Progress value={flightProgress} className="h-2" />
        </div>
        
        {/* Phase navigation buttons */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handlePreviousPhase}
            disabled={currentPhaseIndex === 0}
            className="text-xs"
          >
            Previous Phase
          </Button>
          
          {currentPhase === 'takeoff' && (
            <Button 
              variant="destructive" 
              size="sm"
              className="mx-1 text-xs"
              onClick={() => {
                toast({
                  title: "Takeoff Rejected",
                  description: "Performing emergency braking procedure",
                  variant: "destructive",
                });
              }}
            >
              <AlertTriangle className="w-4 h-4 mr-1" />
              Reject Takeoff
            </Button>
          )}
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleNextPhase}
            disabled={currentPhaseIndex === phases.length - 1}
            className="text-xs"
          >
            Next Phase
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default FlightPhaseSimulation;
