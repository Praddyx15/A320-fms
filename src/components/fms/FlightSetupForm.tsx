import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface FlightSetupFormProps {
  onSubmit: (flightData: FlightData) => void;
}

export interface FlightData {
  departure: string;
  destination: string;
  flightNumber: string;
  costIndex: string;
  cruiseAltitude: string;
  alternate: string;
  fuelPlanned: string;
  fuelReserve: string;
  fuelAlternate: string;
  fuelFinal: string;
  zfw: string;
  takeoffWeight: string;
  landingWeight: string;
  passengerCount: string;
  cargoWeight: string;
  callsign: string;
}

const FlightSetupForm: React.FC<FlightSetupFormProps> = ({ onSubmit }) => {
  const [flightData, setFlightData] = useState<FlightData>({
    departure: "EDDF",
    destination: "LFPG",
    flightNumber: "AFR1234",
    costIndex: "25",
    cruiseAltitude: "320",
    alternate: "LFPO",
    fuelPlanned: "8500",
    fuelReserve: "2000",
    fuelAlternate: "1500",
    fuelFinal: "1000",
    zfw: "58000",
    takeoffWeight: "66500",
    landingWeight: "62000",
    passengerCount: "150",
    cargoWeight: "2000",
    callsign: "AFR1234",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFlightData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(flightData);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl">A320neo Flight Setup</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-3 text-blue-600">Route Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="departure">Departure ICAO</Label>
                <Input
                  id="departure"
                  name="departure"
                  value={flightData.departure}
                  onChange={handleChange}
                  placeholder="EDDF"
                  maxLength={4}
                  className="uppercase"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">Destination ICAO</Label>
                <Input
                  id="destination"
                  name="destination"
                  value={flightData.destination}
                  onChange={handleChange}
                  placeholder="LFPG"
                  maxLength={4}
                  className="uppercase"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="flightNumber">Flight Number</Label>
                <Input
                  id="flightNumber"
                  name="flightNumber"
                  value={flightData.flightNumber}
                  onChange={handleChange}
                  placeholder="AFR1234"
                  maxLength={7}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="callsign">ATC Callsign</Label>
                <Input
                  id="callsign"
                  name="callsign"
                  value={flightData.callsign}
                  onChange={handleChange}
                  placeholder="AFR1234"
                  maxLength={7}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="alternate">Alternate ICAO</Label>
                <Input
                  id="alternate"
                  name="alternate"
                  value={flightData.alternate}
                  onChange={handleChange}
                  placeholder="LFPO"
                  maxLength={4}
                  className="uppercase"
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-3 text-blue-600">Performance Parameters</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="costIndex">Cost Index</Label>
                <Input
                  id="costIndex"
                  name="costIndex"
                  value={flightData.costIndex}
                  onChange={handleChange}
                  placeholder="25"
                  type="number"
                  min="0"
                  max="999"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cruiseAltitude">Cruise FL</Label>
                <Input
                  id="cruiseAltitude"
                  name="cruiseAltitude"
                  value={flightData.cruiseAltitude}
                  onChange={handleChange}
                  placeholder="320"
                  type="number"
                  min="0"
                  max="410"
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-3 text-blue-600">Fuel Planning (kg)</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fuelPlanned">Trip Fuel</Label>
                <Input
                  id="fuelPlanned"
                  name="fuelPlanned"
                  value={flightData.fuelPlanned}
                  onChange={handleChange}
                  placeholder="8500"
                  type="number"
                  min="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fuelReserve">Reserve Fuel</Label>
                <Input
                  id="fuelReserve"
                  name="fuelReserve"
                  value={flightData.fuelReserve}
                  onChange={handleChange}
                  placeholder="2000"
                  type="number"
                  min="0"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="fuelAlternate">Alternate Fuel</Label>
                <Input
                  id="fuelAlternate"
                  name="fuelAlternate"
                  value={flightData.fuelAlternate}
                  onChange={handleChange}
                  placeholder="1500"
                  type="number"
                  min="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fuelFinal">Final Reserve</Label>
                <Input
                  id="fuelFinal"
                  name="fuelFinal"
                  value={flightData.fuelFinal}
                  onChange={handleChange}
                  placeholder="1000"
                  type="number"
                  min="0"
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-3 text-blue-600">Weight and Balance (kg)</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="zfw">Zero Fuel Weight</Label>
                <Input
                  id="zfw"
                  name="zfw"
                  value={flightData.zfw}
                  onChange={handleChange}
                  placeholder="58000"
                  type="number"
                  min="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="takeoffWeight">Takeoff Weight</Label>
                <Input
                  id="takeoffWeight"
                  name="takeoffWeight"
                  value={flightData.takeoffWeight}
                  onChange={handleChange}
                  placeholder="66500"
                  type="number"
                  min="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="landingWeight">Landing Weight</Label>
                <Input
                  id="landingWeight"
                  name="landingWeight"
                  value={flightData.landingWeight}
                  onChange={handleChange}
                  placeholder="62000"
                  type="number"
                  min="0"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="passengerCount">Passengers</Label>
                <Input
                  id="passengerCount"
                  name="passengerCount"
                  value={flightData.passengerCount}
                  onChange={handleChange}
                  placeholder="150"
                  type="number"
                  min="0"
                  max="180"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cargoWeight">Cargo Weight</Label>
                <Input
                  id="cargoWeight"
                  name="cargoWeight"
                  value={flightData.cargoWeight}
                  onChange={handleChange}
                  placeholder="2000"
                  type="number"
                  min="0"
                />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full">
            Initialize FMS and Continue
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default FlightSetupForm;
