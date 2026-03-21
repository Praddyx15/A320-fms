
import React from "react";
import { ScreenProps } from "../FMSScreen";

const WeatherInfoScreen: React.FC<ScreenProps> = ({ flightData, weatherData }) => {
  // Use provided weather data or default values
  const weather = weatherData || {
    visibilityKm: 10,
    windDirection: 270,
    windSpeed: 15,
    temperature: -54,
    turbulence: "light",
    icing: "none",
    precipitation: "none",
    ceiling: 35000,
    pressureQNH: 1013,
    weatherWarning: false,
    weatherAlerts: []
  };
  
  // Format wind direction to 3 digits
  const formattedWindDir = weather.windDirection.toFixed(0).padStart(3, '0');
  
  return (
    <div className="h-full">
      <div className="grid grid-cols-2 text-center border-b border-green-500/30 pb-1">
        <div className="font-bold">WEATHER INFO</div>
        <div className="text-right">UTC 12:05</div>
      </div>
      
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2">
        <div className="col-span-2 mb-1">
          <div className="flex justify-between">
            <span className="text-cyan-400">ROUTE WEATHER</span>
            <span className="text-white">{flightData?.departure || 'EDDF'}-{flightData?.destination || 'LFPG'}</span>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between">
            <span>WIND</span>
            <span className="text-white">{formattedWindDir}°/{Math.round(weather.windSpeed)}KT</span>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between">
            <span>TEMP</span>
            <span className="text-white">{weather.temperature.toFixed(1)}°C</span>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between">
            <span>VIS</span>
            <span className="text-white">{weather.visibilityKm.toFixed(1)}KM</span>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between">
            <span>QNH</span>
            <span className="text-white">{weather.pressureQNH}</span>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between">
            <span>TURB</span>
            <span className={`text-${weather.turbulence === 'severe' ? 'red' : weather.turbulence === 'moderate' ? 'amber' : 'white'}-400`}>
              {weather.turbulence.toUpperCase()}
            </span>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between">
            <span>ICING</span>
            <span className={`text-${weather.icing === 'severe' ? 'red' : weather.icing === 'moderate' ? 'amber' : 'white'}-400`}>
              {weather.icing.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
      
      <div className="mt-3 border-t border-green-500/30 pt-1">
        <div className="flex justify-between">
          <span>PRECIPITATION</span>
          <span className="text-white">
            {weather.precipitation.toUpperCase() === 'NONE' ? 'NIL' : weather.precipitation.toUpperCase()}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>CEILING</span>
          <span className="text-white">{(Math.round(weather.ceiling / 100) * 100).toString()} FT</span>
        </div>
      </div>
      
      <div className="mt-3 border-t border-green-500/30 pt-1">
        <div className="text-center mb-1 text-xs">DESTINATION TREND</div>
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="font-bold">TIME</div>
          <div className="font-bold">WIND</div>
          <div className="font-bold">WEATHER</div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-white">12:00</div>
          <div className="text-white">260°/15KT</div>
          <div className="text-white">CAVOK</div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-white">14:00</div>
          <div className="text-white">270°/18KT</div>
          <div className="text-white">SCT035</div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-white">16:00</div>
          <div className="text-white">290°/20KT</div>
          <div className="text-white">BKN030</div>
        </div>
      </div>
      
      <div className="mt-2 pt-1 text-center">
        {weather.weatherWarning ? (
          <div className="text-yellow-400 text-xs">CAUTION: WEATHER DETERIORATING</div>
        ) : (
          <div className="text-green-400 text-xs">WEATHER CONDITIONS ACCEPTABLE</div>
        )}
      </div>
    </div>
  );
};

export default WeatherInfoScreen;
