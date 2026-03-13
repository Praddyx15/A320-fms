
import React from "react";
import { ScreenProps } from "../FMSScreen";

const InitScreen: React.FC<ScreenProps> = ({ flightData = {} }) => (
  <div className="grid grid-cols-2 gap-4 h-full">
    <div className="flex flex-col justify-between">
      <div>
        <div className="text-center font-bold">INIT</div>
        <div className="flex justify-between">
          <span>COST INDEX</span>
          <span className="text-white">{flightData.costIndex || "25"}</span>
        </div>
        <div className="flex justify-between">
          <span>CRZ FL</span>
          <span className="text-white">{flightData.cruiseAltitude || "320"}</span>
        </div>
      </div>
      <div>
        <div className="flex justify-between">
          <span>ALTN</span>
          <span className="text-white">{flightData.alternate || "LFPO"}</span>
        </div>
        <div className="flex justify-between">
          <span>PAX/CARGO</span>
          <span className="text-white">
            {flightData.passengerCount || "150"}/{flightData.cargoWeight || "2000"}
          </span>
        </div>
      </div>
    </div>

    <div className="flex flex-col justify-between">
      <div>
        <div className="flex justify-between">
          <span>FROM</span>
          <span className="text-white">{flightData.departure || "EDDF"}</span>
        </div>
        <div className="flex justify-between">
          <span>TO</span>
          <span className="text-white">{flightData.destination || "LFPG"}</span>
        </div>
      </div>
      <div>
        <div className="flex justify-between">
          <span>TRIP</span>
          <span className="text-white">{flightData.fuelPlanned || "8500"}</span>
        </div>
        <div className="flex justify-between">
          <span>RTE RSRV</span>
          <span className="text-white">{flightData.fuelReserve || "2000"}</span>
        </div>
        <div className="flex justify-between">
          <span>ALTN</span>
          <span className="text-white">{flightData.fuelAlternate || "1500"}</span>
        </div>
        <div className="flex justify-between">
          <span>FINAL FUEL</span>
          <span className="text-white">{flightData.fuelFinal || "1000"}</span>
        </div>
        <div className="flex justify-between">
          <span>ZFW</span>
          <span className="text-white">{flightData.zfw || "58000"}</span>
        </div>
      </div>
    </div>
  </div>
);

export default InitScreen;
