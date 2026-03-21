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
    departure: '',
    destination: '',
    alternate: '',
    cruiseAltitude: '',
    flightNumber: '',
    callsign: '',
    costIndex: '',
    zfw: '',
    tripFuel: '',
    reserve: '',
    alternateFuel: '',
    finalReserve: '',
    passengers: '',
    cargo: '',
  });

  const [airportSuggestions, setAirportSuggestions] = useState<any[]>([]);
  const [activeSearchField, setActiveSearchField] = useState<string | null>(null);
  const [airportsDb, setAirportsDb] = useState<any[]>([]);

  // Load airports database
  useEffect(() => {
    import('@/data/airports.json').then(data => {
      setAirportsDb(data.default || data);
    }).catch(err => console.error("Could not load airports database", err));
  }, []);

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


  // Calculate distance between two points (Haversine formula) in Nautical Miles
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 3440.065; // Earth radius in NM
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const updateFuelAndDistance = (updatedData: typeof formData) => {
    // Fallback dictionary for common international airports not in FAA data
    const internationalHubs: Record<string, { lat: number; lon: number }> = {
      'RJAA': { lat: 35.7647, lon: 140.3863 },
      'VHHH': { lat: 22.3089, lon: 113.9145 },
      'KJFK': { lat: 40.6413, lon: -73.7781 },
      'KLAX': { lat: 33.9416, lon: -118.4085 },
      'EGLL': { lat: 51.4700, lon: -0.4543 },
      'LFPG': { lat: 49.0097, lon: 2.5479 },
      'EDDF': { lat: 50.0333, lon: 8.5705 },
      'EHAM': { lat: 52.3105, lon: 4.7683 },
      'OMDB': { lat: 25.2532, lon: 55.3657 },
      'WSSS': { lat: 1.3644, lon: 103.9915 }
    };

    const getCoord = (icao: string) => {
      const dbMatch = airportsDb.find(a => a.icao === icao);
      if (dbMatch?.lat && dbMatch?.lon) return dbMatch;
      return internationalHubs[icao];
    };

    const dep = getCoord(updatedData.departure);
    const dest = getCoord(updatedData.destination);

    if (dep && dest) {
      const dist = calculateDistance(dep.lat, dep.lon, dest.lat, dest.lon);
      
      const tripFuel = Math.round(dist * 5.2);
      const reserve = Math.max(1200, Math.round(tripFuel * 0.05));
      const alternateFuel = 1500;
      const finalReserve = 1200;
      
      setFormData(prev => ({
        ...prev,
        tripFuel: tripFuel.toString(),
        reserve: reserve.toString(),
        alternateFuel: alternateFuel.toString(),
        finalReserve: finalReserve.toString()
      }));

      // Distance check
      if (dist > 3500) {
        setErrors(prev => ({ ...prev, destination: "CHECK DESTINATION (Distance > 3500nm)" }));
      } else {
        setErrors(prev => ({ ...prev, destination: "" }));
      }
    } else {
      // Clear values if airports are not found or incomplete
      setFormData(prev => ({
        ...prev,
        tripFuel: "",
        reserve: "",
        alternateFuel: "",
        finalReserve: ""
      }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const upperValue = value.toUpperCase();
    
    // Update local state
    const newFormData = { ...formData, [name]: upperValue };
    setFormData(newFormData);
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }

    // Handle airport search and trigger fuel update
    if (['departure', 'destination'].includes(name)) {
      if (upperValue.length === 4) {
        updateFuelAndDistance(newFormData);
      }
      
      setActiveSearchField(name);
      if (upperValue.length >= 1) {
        const matches = airportsDb.filter(a => 
          a.icao.startsWith(upperValue) || 
          a.name.toUpperCase().includes(upperValue)
        ).slice(0, 5);
        setAirportSuggestions(matches);
      } else {
        setAirportSuggestions([]);
      }
    }
  };

  const selectAirport = (field: string, airport: any) => {
    const newFormData = { ...formData, [field]: airport.icao };
    setFormData(newFormData);
    setAirportSuggestions([]);
    setActiveSearchField(null);
    updateFuelAndDistance(newFormData);
  };

  const handleSaveSetup = () => {
    localStorage.setItem('fms_saved_setup', JSON.stringify(formData));
    toast.success("Flight setup saved", {
      description: "Your configuration will be loaded automatically next time"
    });
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!validateICAO(formData.departure)) {
      newErrors.departure = "Must be 4-letter ICAO code";
    }
    if (!validateICAO(formData.destination)) {
      newErrors.destination = "Must be 4-letter ICAO code";
    }
    
    const cruiseAlt = parseInt(formData.cruiseAltitude);
    if (isNaN(cruiseAlt) || cruiseAlt < 1000 || cruiseAlt > 37000) {
      newErrors.cruiseAltitude = "Altitude must be 1000-37000 ft";
    }

    const costIndex = parseInt(formData.costIndex);
    if (isNaN(costIndex) || costIndex < 0 || costIndex > 999) {
      newErrors.costIndex = "Cost Index must be 0-999";
    }

    const zfw = parseInt(formData.zfw);
    // MZFW 64300, OEW approx 44000
    if (isNaN(zfw) || zfw < 44000 || zfw > 64300) {
      newErrors.zfw = `ZFW must be 44000-64300 kg (A320neo)`;
    }

    // Weight & Cality Check
    const totalFuel = parseInt(formData.tripFuel) + parseInt(formData.reserve) + parseInt(formData.alternateFuel) + parseInt(formData.finalReserve);
    if (totalFuel > 19035) {
      toast.error("FUEL CAPACITY EXCEEDED", { description: "Maximum fuel capacity for A320neo is 19,035 kg" });
      newErrors.tripFuel = "Fuel exceeds capacity";
    }

    if (zfw + totalFuel > 79000) {
      toast.error("MTOW EXCEEDED", { description: "Current weight (ZFW + Fuel) exceeds MTOW of 79,000 kg" });
      newErrors.zfw = "Weight exceeds MTOW";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
    setFlightData('cruiseAltitude', parseInt(formData.cruiseAltitude));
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
                <CardTitle className="text-2xl text-white font-pfd tracking-wider">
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
                <div className="space-y-2 relative">
                  <Label htmlFor="departure" className="text-white font-mono text-xs">
                    DEPARTURE <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="departure"
                    name="departure"
                    value={formData.departure}
                    onChange={handleChange}
                    autoComplete="off"
                    maxLength={4}
                    required
                    className={`font-mono uppercase bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.departure ? 'border-display-amber' : ''
                    }`}
                  />
                  {activeSearchField === 'departure' && airportSuggestions.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-cockpit-panel border border-cockpit-border rounded shadow-xl max-h-40 overflow-y-auto">
                      {airportSuggestions.map(a => (
                        <div 
                          key={a.icao}
                          onClick={() => selectAirport('departure', a)}
                          className="p-2 hover:bg-cockpit-primary/20 cursor-pointer border-b border-cockpit-border/30 last:border-0"
                        >
                          <div className="text-display-green font-bold text-xs">{a.icao}</div>
                          <div className="text-white/60 text-[10px] truncate">{a.name}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {errors.departure && (
                    <p className="text-display-amber text-xs font-mono">{errors.departure}</p>
                  )}
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="destination" className="text-white font-mono text-xs">
                    DESTINATION <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="destination"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    autoComplete="off"
                    maxLength={4}
                    required
                    className={`font-mono uppercase bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.destination ? 'border-display-amber' : ''
                    }`}
                  />
                  {activeSearchField === 'destination' && airportSuggestions.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-cockpit-panel border border-cockpit-border rounded shadow-xl max-h-40 overflow-y-auto">
                      {airportSuggestions.map(a => (
                        <div 
                          key={a.icao}
                          onClick={() => selectAirport('destination', a)}
                          className="p-2 hover:bg-cockpit-primary/20 cursor-pointer border-b border-cockpit-border/30 last:border-0"
                        >
                          <div className="text-display-green font-bold text-xs">{a.icao}</div>
                          <div className="text-white/60 text-[10px] truncate">{a.name}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {errors.destination && (
                    <p className="text-display-amber text-xs font-mono">{errors.destination}</p>
                  )}
                </div>
                <div className="space-y-2 relative">
                  <Label htmlFor="alternate" className="text-white font-mono text-xs">
                    ALTERNATE
                  </Label>
                  <Input
                    id="alternate"
                    name="alternate"
                    value={formData.alternate}
                    onChange={handleChange}
                    autoComplete="off"
                    maxLength={4}
                    className={`font-mono uppercase bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.alternate ? 'border-display-amber' : ''
                    }`}
                  />
                  {activeSearchField === 'alternate' && airportSuggestions.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-cockpit-panel border border-cockpit-border rounded shadow-xl max-h-40 overflow-y-auto">
                      {airportSuggestions.map(a => (
                        <div 
                          key={a.icao}
                          onClick={() => selectAirport('alternate', a)}
                          className="p-2 hover:bg-cockpit-primary/20 cursor-pointer border-b border-cockpit-border/30 last:border-0"
                        >
                          <div className="text-display-green font-bold text-xs">{a.icao}</div>
                          <div className="text-white/60 text-[10px] truncate">{a.name}</div>
                        </div>
                      ))}
                    </div>
                  )}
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
                    CRUISE ALT (FT) <span className="text-display-amber">*</span>
                  </Label>
                  <Input
                    id="cruiseAltitude"
                    name="cruiseAltitude"
                    placeholder="MAX 37000"
                    value={formData.cruiseAltitude}
                    onChange={handleChange}
                    type="number"
                    required
                    className={`font-mono bg-black/60 border-cockpit-border text-display-green focus:border-display-cyan ${
                      errors.cruiseAltitude ? 'border-red-600 shadow-[0_0_8px_rgba(220,38,38,0.5)]' : ''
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
                    readOnly
                    className="font-mono bg-black/40 border-cockpit-border/50 text-display-cyan cursor-not-allowed"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reserve" className="text-white font-mono text-xs">RESERVE</Label>
                  <Input
                    id="reserve"
                    name="reserve"
                    value={formData.reserve}
                    readOnly
                    className="font-mono bg-black/40 border-cockpit-border/50 text-display-cyan cursor-not-allowed"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="alternateFuel" className="text-white font-mono text-xs">ALTN</Label>
                  <Input
                    id="alternateFuel"
                    name="alternateFuel"
                    value={formData.alternateFuel}
                    readOnly
                    className="font-mono bg-black/40 border-cockpit-border/50 text-display-cyan cursor-not-allowed"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="finalReserve" className="text-white font-mono text-xs">FINAL</Label>
                  <Input
                    id="finalReserve"
                    name="finalReserve"
                    value={formData.finalReserve}
                    readOnly
                    className="font-mono bg-black/40 border-cockpit-border/50 text-display-cyan cursor-not-allowed"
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
                      errors.zfw ? 'border-red-600 shadow-[0_0_8px_rgba(220,38,38,0.5)]' : ''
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
