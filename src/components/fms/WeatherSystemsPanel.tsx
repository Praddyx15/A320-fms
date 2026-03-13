
import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { 
  Cloud, CloudRain, CloudLightning, CloudSnow, 
  Wind, Thermometer, Droplet, AlertTriangle,
  CloudFog, ArrowDown
} from "lucide-react";
import { FlightData } from "./FlightSetupForm";

interface WeatherSystemsPanelProps {
  className?: string;
  flightData?: FlightData | null;
  flightPhase?: string;
}

const WeatherSystemsPanel: React.FC<WeatherSystemsPanelProps> = ({ 
  className,
  flightData,
  flightPhase = "cruise"
}) => {
  // Weather system states
  const [weatherState, setWeatherState] = useState({
    visibilityKm: 10,
    windDirection: 270,
    windSpeed: 15,
    temperature: -54,
    turbulence: "light", // none, light, moderate, severe
    icing: "none", // none, light, moderate, severe
    precipitation: "none", // none, rain, snow, thunderstorm
    ceiling: 35000,
    pressureQNH: 1013,
    windShear: false,
    stormProximity: false,
    weatherWarning: false,
    weatherAlerts: [] as string[]
  });
  
  // Simulate weather changes
  useEffect(() => {
    // Set initial weather based on flight phase
    if (flightPhase === "cruise") {
      setWeatherState(prev => ({
        ...prev,
        visibilityKm: 50,
        temperature: -54,
        turbulence: "light",
        ceiling: 35000
      }));
    } else if (flightPhase === "approach") {
      setWeatherState(prev => ({
        ...prev,
        visibilityKm: 8,
        temperature: 10,
        turbulence: "moderate",
        ceiling: 3500,
        precipitation: Math.random() > 0.5 ? "rain" : "none"
      }));
    }
    
    // Weather changes over time
    const interval = setInterval(() => {
      setWeatherState(prev => {
        // Create some random variations
        const windDirChange = Math.random() * 10 - 5;
        const windSpeedChange = Math.random() * 2 - 1;
        const tempChange = Math.random() * 0.6 - 0.3;
        const visibilityChange = Math.random() * 0.5 - 0.25;
        
        // New values
        const newWindDir = (prev.windDirection + windDirChange + 360) % 360;
        const newWindSpeed = Math.max(0, Math.min(50, prev.windSpeed + windSpeedChange));
        const newTemp = prev.temperature + tempChange;
        const newVisibility = Math.max(0, Math.min(50, prev.visibilityKm + visibilityChange));
        
        // Randomly change weather conditions occasionally
        let newTurbulence = prev.turbulence;
        let newIcing = prev.icing;
        let newPrecipitation = prev.precipitation;
        let newWindShear = prev.windShear;
        let newStormProximity = prev.stormProximity;
        
        // Small chance of changing conditions
        if (Math.random() < 0.02) {
          const turbOptions = ["none", "light", "moderate", "severe"];
          newTurbulence = turbOptions[Math.floor(Math.random() * turbOptions.length)];
        }
        
        if (Math.random() < 0.01) {
          const icingOptions = ["none", "light", "moderate", "severe"];
          newIcing = icingOptions[Math.floor(Math.random() * icingOptions.length)];
        }
        
        if (Math.random() < 0.01) {
          const precipOptions = ["none", "rain", "snow", "thunderstorm", "fog"];
          newPrecipitation = precipOptions[Math.floor(Math.random() * precipOptions.length)];
        }
        
        // Wind shear and storms are rare
        if (Math.random() < 0.005) {
          newWindShear = !prev.windShear;
        }
        
        if (Math.random() < 0.005) {
          newStormProximity = !prev.stormProximity;
        }
        
        // Generate weather alerts
        const alerts: string[] = [];
        if (newTurbulence === "severe") {
          alerts.push("SEVERE TURBULENCE");
        } else if (newTurbulence === "moderate") {
          alerts.push("MODERATE TURBULENCE");
        }
        
        if (newIcing === "severe") {
          alerts.push("SEVERE ICING");
        } else if (newIcing === "moderate") {
          alerts.push("MODERATE ICING");
        }
        
        if (newWindShear) {
          alerts.push("WIND SHEAR DETECTED");
        }
        
        if (newStormProximity) {
          alerts.push("THUNDERSTORMS VICINITY");
        }
        
        if (newPrecipitation === "thunderstorm") {
          alerts.push("THUNDERSTORM");
        }
        
        if (newVisibility < 1.5) {
          alerts.push("LOW VISIBILITY");
        }
        
        return {
          visibilityKm: newVisibility,
          windDirection: newWindDir,
          windSpeed: newWindSpeed,
          temperature: newTemp,
          turbulence: newTurbulence,
          icing: newIcing,
          precipitation: newPrecipitation,
          ceiling: prev.ceiling,
          pressureQNH: prev.pressureQNH,
          windShear: newWindShear,
          stormProximity: newStormProximity,
          weatherWarning: alerts.length > 0,
          weatherAlerts: alerts
        };
      });
    }, 5000);
    
    return () => clearInterval(interval);
  }, [flightPhase]);
  
  // Get weather condition icon
  const getWeatherIcon = () => {
    switch (weatherState.precipitation) {
      case "rain":
        return <CloudRain className="w-6 h-6 text-blue-400" />;
      case "snow":
        return <CloudSnow className="w-6 h-6 text-blue-100" />;
      case "thunderstorm":
        return <CloudLightning className="w-6 h-6 text-yellow-400" />;
      case "fog":
        return <CloudFog className="w-6 h-6 text-gray-400" />;
      default:
        return <Cloud className="w-6 h-6 text-gray-400" />;
    }
  };
  
  // Get turbulence text color
  const getTurbulenceColor = () => {
    switch (weatherState.turbulence) {
      case "severe":
        return "text-red-500";
      case "moderate":
        return "text-amber-400";
      case "light":
        return "text-yellow-300";
      default:
        return "text-green-400";
    }
  };
  
  // Get icing text color
  const getIcingColor = () => {
    switch (weatherState.icing) {
      case "severe":
        return "text-red-500";
      case "moderate":
        return "text-amber-400";
      case "light":
        return "text-yellow-300";
      default:
        return "text-green-400";
    }
  };

  return (
    <div className={cn("bg-gray-900 border-2 border-gray-700 p-4 rounded-md", className)}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white text-sm font-semibold">
          <Cloud className="w-4 h-4 inline mr-2" />
          Weather Systems
        </h3>
        
        {weatherState.weatherWarning && (
          <div className="flex items-center text-amber-400 text-xs">
            <AlertTriangle className="w-4 h-4 mr-1" />
            WEATHER ADVISORY
          </div>
        )}
      </div>
      
      {/* Main weather display */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Left column - Main weather conditions */}
        <div className="col-span-1 flex flex-col items-center justify-center">
          {getWeatherIcon()}
          <div className="mt-2 text-center">
            <div className="text-sm text-white">
              {weatherState.precipitation === "none" ? "Clear" : 
               weatherState.precipitation === "rain" ? "Rain" : 
               weatherState.precipitation === "snow" ? "Snow" : 
               weatherState.precipitation === "fog" ? "Fog" : "Thunderstorm"}
            </div>
            <div className="text-xs text-gray-400">
              Visibility {weatherState.visibilityKm.toFixed(1)} km
            </div>
          </div>
        </div>
        
        {/* Middle column - Temp and wind */}
        <div className="col-span-1 flex flex-col space-y-2">
          <div className="flex justify-between items-center">
            <Thermometer className="w-4 h-4 text-red-400" />
            <span className="text-white text-sm">
              {weatherState.temperature.toFixed(1)}°C
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <Wind className="w-4 h-4 text-blue-400" />
            <span className="text-white text-sm">
              {Math.round(weatherState.windDirection).toString().padStart(3, '0')}°/{Math.round(weatherState.windSpeed)} KT
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <Droplet className="w-4 h-4 text-blue-300" />
            <span className="text-white text-sm">
              QNH {weatherState.pressureQNH} hPa
            </span>
          </div>
        </div>
        
        {/* Right column - Turbulence and icing */}
        <div className="col-span-1 flex flex-col space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">TURB</span>
            <span className={cn("text-sm", getTurbulenceColor())}>
              {weatherState.turbulence.toUpperCase()}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">ICING</span>
            <span className={cn("text-sm", getIcingColor())}>
              {weatherState.icing.toUpperCase()}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">CEILING</span>
            <span className="text-sm text-white">
              {Math.round(weatherState.ceiling / 100) * 100} FT
            </span>
          </div>
        </div>
      </div>
      
      {/* Wind direction indicator */}
      <div className="border-t border-b border-gray-700 py-3 my-3">
        <div className="flex justify-center items-center mb-2">
          <div className="text-xs text-gray-400 mr-2">Wind Direction</div>
          <ArrowDown 
            className="w-4 h-4 text-blue-400 transform" 
            style={{ transform: `rotate(${weatherState.windDirection}deg)` }}
          />
          <div className="text-xs text-white ml-2">
            {Math.round(weatherState.windDirection)}°
          </div>
        </div>
        
        <div className="w-full h-8 bg-gray-800 rounded-full relative">
          {/* North marker */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 text-[10px] text-red-400">N</div>
          
          {/* East marker */}
          <div className="absolute top-1/2 right-1 transform -translate-y-1/2 text-[10px] text-white">E</div>
          
          {/* South marker */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-[10px] text-white">S</div>
          
          {/* West marker */}
          <div className="absolute top-1/2 left-1 transform -translate-y-1/2 text-[10px] text-white">W</div>
          
          {/* Wind direction indicator */}
          <div 
            className="absolute w-1 h-6 bg-blue-500"
            style={{ 
              left: `calc(50% - 0.5px)`,
              top: `calc(50% - 3px)`,
              transformOrigin: 'center top',
              transform: `rotate(${weatherState.windDirection}deg)`
            }}
          >
            <div className="w-3 h-3 bg-blue-500 rounded-full absolute -bottom-1 left-1/2 transform -translate-x-1/2"></div>
          </div>
        </div>
      </div>
      
      {/* Weather alerts */}
      <div className={cn(
        "py-2 px-3 rounded",
        weatherState.weatherAlerts.length > 0 ? "bg-amber-900/30" : "bg-gray-800"
      )}>
        <div className="text-xs text-white mb-1">
          {weatherState.weatherAlerts.length > 0 ? "ACTIVE ALERTS" : "NO ACTIVE ALERTS"}
        </div>
        
        <div className="space-y-1">
          {weatherState.weatherAlerts.length > 0 ? (
            weatherState.weatherAlerts.map((alert, index) => (
              <div key={index} className="text-xs text-amber-400 flex items-center">
                <AlertTriangle className="w-3 h-3 inline mr-1 flex-shrink-0" />
                {alert}
              </div>
            ))
          ) : (
            <div className="text-xs text-gray-400">Weather conditions nominal</div>
          )}
        </div>
        
        {weatherState.windShear && (
          <div className="mt-2 text-xs text-red-500 font-bold animate-pulse">
            WIND SHEAR ALERT
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherSystemsPanel;
