
import React from "react";
import FMSDisplay from "./FMSDisplay";
import { FlightData } from "./FlightSetupForm";
import InitScreen from "./screens/InitScreen";
import FlightPlanScreen from "./screens/FlightPlanScreen";
import ProgressScreen from "./screens/ProgressScreen";
import PerfScreen from "./screens/PerfScreen";
import RadNavScreen from "./screens/RadNavScreen";
import FuelPredScreen from "./screens/FuelPredScreen";
import WeatherInfoScreen from "./screens/WeatherInfoScreen";
import SystemStatusScreen from "./screens/SystemStatusScreen";
import ATCCommScreen from "./screens/ATCCommScreen";

export interface FMSScreenProps {
  currentPage: string;
  flightData?: FlightData | null;
  engineData?: any;
  weatherData?: any;
  scratchpad?: string;
  engineStatus?: boolean[];
}

export interface ScreenProps {
  flightData?: FlightData | null;
  engineData?: any;
  weatherData?: any;
  scratchpad?: string;
  engineStatus?: boolean[];
}

const FMSScreen: React.FC<FMSScreenProps> = ({ 
  currentPage, 
  flightData,
  engineData,
  weatherData,
  scratchpad,
  engineStatus
}) => {
  const renderScreen = () => {
    switch (currentPage) {
      case "init":
        return <InitScreen flightData={flightData} />;
      case "fplan":
        return <FlightPlanScreen flightData={flightData} />;
      case "prog":
        return <ProgressScreen flightData={flightData} />;
      case "perf":
        return <PerfScreen flightData={flightData} />;
      case "rad_nav":
        return <RadNavScreen flightData={flightData} />;
      case "fuel_pred":
        return <FuelPredScreen flightData={flightData} />;
      case "sys_status":
        return <SystemStatusScreen 
          flightData={flightData} 
          engineData={engineData}
          engineStatus={engineStatus}
        />;
      case "weather":
        return <WeatherInfoScreen 
          flightData={flightData} 
          weatherData={weatherData} 
        />;
      case "atc_comm":
        return <ATCCommScreen 
          flightData={flightData} 
          scratchpad={scratchpad}
        />;
      default:
        return <FlightPlanScreen flightData={flightData} />;
    }
  };

  return (
    <FMSDisplay className="w-full h-64 p-1 overflow-hidden text-sm leading-tight">
      {renderScreen()}
    </FMSDisplay>
  );
};

export default FMSScreen;
