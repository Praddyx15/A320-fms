import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFMSStore } from "@/state/store";
import { Plane, Clock, Save } from "lucide-react";
import { toast } from "sonner";

interface ValidationErrors {
  [key: string]: string;
}

const PreFlightSetup: React.FC = () => {
  const { setFlightData, setSetupComplete, flightData } = useFMSStore();
  const [isInitializing, setIsInitializing] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  
  const [formData, setFormData] = useState({
    departure: flightData.departure,
    destination: flightData.destination,
    alternate: flightData.alternate,
    cruiseAltitude: (flightData.cruiseAltitude / 100).toString(),
    flightNumber: flightData.flightNumber,
    callsign: flightData.callsign,
    costIndex: flightData.costIndex.toString(),
    zfw: flightData.zeroFuelWeight.toString(),
    tripFuel: flightData.tripFuel.toString(),
    reserve: flightData.reserve.toString(),
    alternateFuel: flightData.alternateFuel.toString(),
    finalReserve: flightData.finalReserve.toString(),
    passengers: flightData.passengers.toString(),
    cargo: flightData.cargo.toString(),
  });

  // Auto-detect date and time
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Load saved setup from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('fms_saved_setup');
    if (saved) {
      try {
        const savedData = JSON.parse(saved);
        setFormData(savedData);
      } catch (e) {
        console.error('Failed to load saved setup');
      }
    }
  }, []);

  const validateICAO = (code: string): boolean => {
    return /^[A-Z]{4}$/.test(code);
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!validateICAO(formData.departure)) {
      newErrors.departure = "Must be 4-letter ICAO code";
    }
    if (!validateICAO(formData.destination)) {
      newErrors.destination = "Must be 4-letter ICAO code";
    }
    if (formData.alternate && !validateICAO(formData.alternate)) {
      newErrors.alternate = "Must be 4-letter ICAO code";
    }
    
    const cruiseFL = parseInt(formData.cruiseAltitude);
    if (isNaN(cruiseFL) || cruiseFL < 10 || cruiseFL > 410) {
      newErrors.cruiseAltitude = "FL must be between 010 and 410";
    }

    const costIndex = parseInt(formData.costIndex);
    if (isNaN(costIndex) || costIndex < 0 || costIndex > 999) {
      newErrors.costIndex = "Cost Index must be 0-999";
    }

    const zfw = parseInt(formData.zfw);
    if (isNaN(zfw) || zfw < 35000 || zfw > 64300) {
      newErrors.zfw = "ZFW must be 35000-64300 kg";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value.toUpperCase() }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSaveSetup = () => {
    localStorage.setItem('fms_saved_setup', JSON.stringify(formData));
    toast.success("Flight setup saved", {
      description: "Your configuration will be loaded automatically next time"
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Validation Error", {
        description: "Please correct the highlighted fields"
      });
      return;
    }

    setIsInitializing(true);

    // Map form data to store format
    setFlightData('departure', formData.departure);
    setFlightData('destination', formData.destination);
    setFlightData('alternate', formData.alternate);
    setFlightData('cruiseAltitude', parseInt(formData.cruiseAltitude) * 100);
    setFlightData('flightNumber', formData.flightNumber);
    setFlightData('callsign', formData.callsign);
    setFlightData('costIndex', parseInt(formData.costIndex));
    setFlightData('zeroFuelWeight', parseInt(formData.zfw));
    setFlightData('tripFuel', parseInt(formData.tripFuel));
    setFlightData('reserve', parseInt(formData.reserve));
    setFlightData('alternateFuel', parseInt(formData.alternateFuel));
    setFlightData('finalReserve', parseInt(formData.finalReserve));
    setFlightData('passengers', parseInt(formData.passengers));
    setFlightData('cargo', parseInt(formData.cargo));

    // Simulate initialization sequence
    setTimeout(() => {
      setSetupComplete(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-cockpit-dark via-black to-cockpit-dark flex items-center justify-center p-4">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,102,0.03)_0%,transparent_70%)]" />
      
      {/* Main Setup Card */}
      <Card className="w-full max-w-4xl bg-cockpit-panel/95 border-cockpit-border backdrop-blur-sm relative z-10">
        <CardHeader className="border-b border-cockpit-border bg-black/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Plane className="w-8 h-8 text-display-green" />
              <div>
                <CardTitle className="text-2xl text-white font-fcu tracking-wider">
                  AIRBUS A320neo PRE-FLIGHT SETUP
                </CardTitle>
                <p className="text-sm text-gray-400 font-mono mt-1">CFM LEAP-1A | FMGS V10.2</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-display-cyan font-mono text-sm">
              <Clock className="w-4 h-4" />
              <span>UTC {currentTime.toISOString().slice(11, 19)}</span>
            </div>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 p-6 max-h-[70vh] overflow-y-auto">
            {/* Route Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-display-cyan font-mono tracking-wide flex items-center gap-2">
                <span className="w-2 h-2 bg-display-cyan rounded-full animate-pulse" />
                ROUTE INFORMATION
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="departure" className="text-white font-mono text-xs">
                    DEPARTURE <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="departure"
                    name="departure"
                    value={formData.departure}
                    onChange={handleChange}
                    maxLength={4}
                    required
                    className={`font-mono uppercase bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.departure ? 'border-display-amber' : ''
                    }`}
                  />
                  {errors.departure && (
                    <p className="text-display-amber text-xs font-mono">{errors.departure}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination" className="text-white font-mono text-xs">
                    DESTINATION <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="destination"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    maxLength={4}
                    required
                    className={`font-mono uppercase bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.destination ? 'border-display-amber' : ''
                    }`}
                  />
                  {errors.destination && (
                    <p className="text-display-amber text-xs font-mono">{errors.destination}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alternate" className="text-white font-mono text-xs">
                    ALTERNATE
                  </Label>
                  <Input
                    id="alternate"
                    name="alternate"
                    value={formData.alternate}
                    onChange={handleChange}
                    maxLength={4}
                    className={`font-mono uppercase bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.alternate ? 'border-display-amber' : ''
                    }`}
                  />
                  {errors.alternate && (
                    <p className="text-display-amber text-xs font-mono">{errors.alternate}</p>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="flightNumber" className="text-white font-mono text-xs">
                    FLIGHT NUMBER <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="flightNumber"
                    name="flightNumber"
                    value={formData.flightNumber}
                    onChange={handleChange}
                    maxLength={7}
                    required
                    className="font-mono uppercase bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="callsign" className="text-white font-mono text-xs">
                    ATC CALLSIGN <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="callsign"
                    name="callsign"
                    value={formData.callsign}
                    onChange={handleChange}
                    maxLength={7}
                    required
                    className="font-mono uppercase bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan"
                  />
                </div>
              </div>
            </div>

            {/* Performance Parameters */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-display-cyan font-mono tracking-wide flex items-center gap-2">
                <span className="w-2 h-2 bg-display-cyan rounded-full animate-pulse" />
                PERFORMANCE
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cruiseAltitude" className="text-white font-mono text-xs">
                    CRUISE FL <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="cruiseAltitude"
                    name="cruiseAltitude"
                    value={formData.cruiseAltitude}
                    onChange={handleChange}
                    type="number"
                    required
                    className={`font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.cruiseAltitude ? 'border-display-amber' : ''
                    }`}
                  />
                  {errors.cruiseAltitude && (
                    <p className="text-display-amber text-xs font-mono">{errors.cruiseAltitude}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="costIndex" className="text-white font-mono text-xs">
                    COST INDEX <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="costIndex"
                    name="costIndex"
                    value={formData.costIndex}
                    onChange={handleChange}
                    type="number"
                    required
                    className={`font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.costIndex ? 'border-display-amber' : ''
                    }`}
                  />
                  {errors.costIndex && (
                    <p className="text-display-amber text-xs font-mono">{errors.costIndex}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Fuel Planning */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-display-cyan font-mono tracking-wide flex items-center gap-2">
                <span className="w-2 h-2 bg-display-cyan rounded-full animate-pulse" />
                FUEL PLANNING (KG)
              </h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tripFuel" className="text-white font-mono text-xs">TRIP</Label>
                  <Input
                    id="tripFuel"
                    name="tripFuel"
                    value={formData.tripFuel}
                    onChange={handleChange}
                    type="number"
                    className="font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reserve" className="text-white font-mono text-xs">RESERVE</Label>
                  <Input
                    id="reserve"
                    name="reserve"
                    value={formData.reserve}
                    onChange={handleChange}
                    type="number"
                    className="font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alternateFuel" className="text-white font-mono text-xs">ALTN</Label>
                  <Input
                    id="alternateFuel"
                    name="alternateFuel"
                    value={formData.alternateFuel}
                    onChange={handleChange}
                    type="number"
                    className="font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="finalReserve" className="text-white font-mono text-xs">FINAL</Label>
                  <Input
                    id="finalReserve"
                    name="finalReserve"
                    value={formData.finalReserve}
                    onChange={handleChange}
                    type="number"
                    className="font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan"
                  />
                </div>
              </div>
            </div>

            {/* Weight & Balance */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-display-cyan font-mono tracking-wide flex items-center gap-2">
                <span className="w-2 h-2 bg-display-cyan rounded-full animate-pulse" />
                WEIGHT & BALANCE (KG)
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="zfw" className="text-white font-mono text-xs">
                    ZFW <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="zfw"
                    name="zfw"
                    value={formData.zfw}
                    onChange={handleChange}
                    type="number"
                    required
                    className={`font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.zfw ? 'border-display-amber' : ''
                    }`}
                  />
                  {errors.zfw && (
                    <p className="text-display-amber text-xs font-mono">{errors.zfw}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passengers" className="text-white font-mono text-xs">PAX</Label>
                  <Input
                    id="passengers"
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    type="number"
                    className="font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cargo" className="text-white font-mono text-xs">CARGO</Label>
                  <Input
                    id="cargo"
                    name="cargo"
                    value={formData.cargo}
                    onChange={handleChange}
                    type="number"
                    className="font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan"
                  />
                </div>
              </div>
            </div>

            {/* Aircraft Type (Pre-filled) */}
            <div className="bg-black/40 border border-cockpit-border rounded p-4">
              <div className="grid grid-cols-2 gap-4 text-sm font-mono">
                <div>
                  <span className="text-gray-400">AIRCRAFT TYPE:</span>
                  <span className="text-display-green ml-2">A320-271N</span>
                </div>
                <div>
                  <span className="text-gray-400">ENGINE:</span>
                  <span className="text-display-green ml-2">CFM LEAP-1A26</span>
                </div>
              </div>
            </div>
          </CardContent>

          {/* Footer Actions */}
          <div className="border-t border-cockpit-border bg-black/40 p-6 flex justify-between items-center">
            <Button
              type="button"
              variant="outline"
              onClick={handleSaveSetup}
              className="bg-cockpit-panel border-cockpit-border text-display-cyan hover:bg-cockpit-panel/80"
            >
              <Save className="w-4 h-4 mr-2" />
              SAVE SETUP
            </Button>
            
            <Button
              type="submit"
              disabled={isInitializing}
              className="bg-display-green text-black hover:bg-display-green/90 font-bold px-8 min-w-[200px]"
            >
              {isInitializing ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  INITIALIZING SYSTEMS...
                </span>
              ) : (
                'START FLIGHT'
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default PreFlightSetup;
