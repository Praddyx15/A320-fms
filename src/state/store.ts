import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Types
export type FlightPhase = 'preflight' | 'taxi' | 'takeoff' | 'climb' | 'cruise' | 'descent' | 'approach' | 'landing' | 'postflight';

export type FlightMode = 'pre' | 't_o' | 'clb' | 'crz' | 'des' | 'app' | 'g_a' | 'done';

export interface FlightData {
  departure: string;
  destination: string;
  cruiseAltitude: number;
  tripFuel: number;
  reserve: number;
  alternateFuel: number;
  finalReserve: number;
  zeroFuelWeight: number;
  passengers: number;
  cargo: number;
  costIndex: number;
  alternate: string;
  flightNumber: string;
  callsign: string;
}

export interface EFISSettings {
  range: number;
  mode: 'ROSE' | 'ARC' | 'NAV' | 'PLAN' | 'ILS';
  weatherOverlay: boolean;
  terrainOverlay: boolean;
  trafficOverlay: boolean;
  vorOverlay: boolean;
  ndbOverlay: boolean;
  waypointOverlay: boolean;
  qnh: number;
  wxrGain: number; // 0-100, default 50
  wxrTilt: number; // -15 to +15 degrees, default 0
}

export interface Waypoint {
  name: string;
  lat: number;
  lon: number;
  altitude: number;
  speed: number;
  distance?: string;
}

export interface ATCMessage {
  time: string;
  from: string;
  message: string;
}

export interface FMSState {
  currentPage: string;
  scratchpad: string;
  scratchpadError: boolean;
  selectedLine: number | null;
  waypoints: Waypoint[];
  scrollOffset: number;
}

export interface ControlsState {
  pitch: number;
  roll: number;
  yaw: number;
  heading: number;
  ias: number;
  altitude: number;
  vsi: number;
  mach: number;
  groundSpeed: number;
  engine1Thrust: number;
  engine2Thrust: number;
  fdActive: boolean;
  ap1Active: boolean;
  ap2Active: boolean;
  athrActive: boolean;
  locActive: boolean;
  apprArmed: boolean;
  speedMode: "MANAGED" | "SELECTED";
  headingMode: "MANAGED" | "SELECTED";
  altitudeMode: "MANAGED" | "SELECTED";
  selectedSpeed: number;
  selectedHeading: number;
  selectedAltitude: number;
  verticalSpeed: number;
  throttleLock: boolean;

  // Enhanced Autopilot State
  lateralMode: 'OFF' | 'HDG' | 'TRK' | 'NAV' | 'LOC' | 'APP' | 'LAND' | 'GA';
  lateralArmed: 'OFF' | 'LOC' | 'APP' | 'NAV';
  verticalMode: 'OFF' | 'ALT' | 'ALT_CAPTURE' | 'VS' | 'FPA' | 'CLB' | 'DES' | 'GS' | 'FLARE';
  verticalArmed: 'OFF' | 'ALT' | 'GS';
  autoThrustMode: 'OFF' | 'TOGA' | 'FLX' | 'MCT' | 'CLB' | 'CRUISE' | 'IDLE' | 'SPEED' | 'MACH';

  // FCU Selected Values
  selectedMach: number;
  selectedVS: number;
  selectedFPA: number;
  
  // FCU Professional Settings
  altitudeIncrement: 100 | 1000;
  fcuMode: 'HDG_VS' | 'TRK_FPA';
  showMetricAlt: boolean;
  expedActive: boolean;
  speedIsMach: boolean;

  // Autopilot Constraints
  speedConstraint: number | null;
  altitudeConstraint: number | null;

  // V-Speeds (Takeoff)
  v1: number;
  vr: number;
  v2: number;
  vapp: number;

  // Speed Protection Values (from FlyByWire aircraft-master)
  vLs: number;           // Lowest Selectable Speed (amber line)
  vMax: number;          // Maximum Operating Speed (red/amber barber pole)
  vAlphaProt: number;    // Alpha Protection Speed (black/amber strip)
  vAlphaMax: number;     // Alpha Max Speed (red bar)
  vStallWarn: number;    // Stall Warning Speed (red strip)
  greenDot: number;      // Green Dot (clean config best L/D)
  slatRetract: number;   // S speed (slat retraction)
  flapRetract: number;   // F speed (flap retraction)
  vFeNext: number;       // Next flap limit speed

  // Speed Trend (10-second prediction)
  speedTrend: number;    // kt/s acceleration

  // Flight law status
  normalLawActive: boolean;
}

export interface EngineData {
  n1Left: number;
  n1Right: number;
  egtLeft: number;
  egtRight: number;
  fuelFlowLeft: number;
  fuelFlowRight: number;
  oilPressureLeft: number;
  oilPressureRight: number;
  oilTempLeft: number;
  oilTempRight: number;
  vibrationLeft: number;
  vibrationRight: number;
}

export interface DisplayToggles {
  showPfd: boolean;
  showNd: boolean;
  showMCDU: boolean;
  showBasicInstruments: boolean;
  showWeather: boolean;
  showEFISPanel: boolean;
  showControlPanel: boolean;
}

export interface TelemetrySnapshot {
  timestamp: number;
  phase: FlightPhase;
  pitch: number;
  roll: number;
  heading: number;
  ias: number;
  altitude: number;
  vsi: number;
  mach: number;
  groundSpeed: number;
  engine1Thrust: number;
  engine2Thrust: number;
  fuelRemaining: number;
}

export interface SystemsState {
  hydraulic: {
    green: boolean;
    yellow: boolean;
    blue: boolean;
  };
  electrical: {
    gen1: boolean;
    gen2: boolean;
    apu: boolean;
  };
  gnss: {
    active: boolean;
    drift: number; // degrees
  };
}

export interface WeatherState {
  windHeading: number;
  windSpeed: number;
  turbulence: number; // 0-10
}

export interface InstructorState {
  isActive: boolean;
  failuresInjected: string[];
  weatherOverride: boolean;
}

export interface FlightSession {
  id: string;
  timestamp: number;
  telemetry: TelemetrySnapshot[];
  score?: number;
  feedback?: string[];
}

// Layout Management Types (DO-178B: Single Source of Truth)
export type InterfaceMode =
  | 'full'
  | 'mcdu-focus'
  | 'instruments'
  | 'pedestal'
  | 'overhead'
  | 'split'
  | 'custom';

export interface CustomLayout {
  id: string;
  name: string;
  components: {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
  }[];
}

export interface LayoutState {
  currentMode: InterfaceMode;
  customLayouts: CustomLayout[];
  splitViewContent: 'mcdu' | 'checklist' | 'flight-plan' | 'system-status';
}

interface FMSStore {
  // Setup
  setupComplete: boolean;
  setSetupComplete: (complete: boolean) => void;

  // Flight Data
  flightData: FlightData;
  setFlightData: (key: keyof FlightData, value: any) => void;

  // Flight Phase & Mode
  flightPhase: FlightPhase;
  setFlightPhase: (phase: FlightPhase) => void;
  flightMode: FlightMode;
  setFlightMode: (mode: FlightMode) => void;

  // EFIS Settings
  efisSettings: EFISSettings;
  setEfisSettings: (settings: Partial<EFISSettings>) => void;

  // FMS State
  fmsState: FMSState;
  setFMSState: (state: Partial<FMSState>) => void;
  setFMSPage: (page: string) => void;
  updateScratchpad: (value: string) => void;
  setScratchpadError: (error: boolean) => void;
  clearScratchpad: () => void;
  selectLine: (line: number | null) => void;
  addWaypoint: (waypoint: Waypoint) => void;
  removeWaypoint: (index: number) => void;
  handleLSK: (side: 'L' | 'R', index: number) => void;
  scrollUp: () => void;
  scrollDown: () => void;

  // ATC Messages
  atcMessages: ATCMessage[];
  addATCMessage: (message: Omit<ATCMessage, 'time'>) => void;

  // Controls State
  controlsState: ControlsState;
  setControlsState: (state: Partial<ControlsState>) => void;

  // Engine Data
  engineData: EngineData;
  setEngineData: (data: EngineData) => void;
  engineStatus: [boolean, boolean];
  setEngineStatus: (status: [boolean, boolean]) => void;

  // Display Toggles
  displayToggles: DisplayToggles;
  setDisplayToggle: (toggle: keyof DisplayToggles, value: boolean) => void;

  // Telemetry & Recording
  replayBuffer: TelemetrySnapshot[];
  addTelemetrySnapshot: (snapshot: TelemetrySnapshot) => void;
  clearReplayBuffer: () => void;

  // Systems State
  systemsState: SystemsState;
  setSystemsState: (state: Partial<SystemsState>) => void;

  // Weather State
  weatherState: WeatherState;
  setWeatherState: (state: Partial<WeatherState>) => void;

  // Instructor State
  instructorState: InstructorState;
  setInstructorState: (state: Partial<InstructorState>) => void;
  injectFailure: (failure: string) => void;
  removeFailure: (failure: string) => void;

  // Flight Sessions
  flightSessions: FlightSession[];
  saveCurrentSession: () => void;
  loadSession: (id: string) => void;

  // Layout Management (DO-178B: Centralized State)
  layoutState: LayoutState;
  setInterfaceMode: (mode: InterfaceMode) => void;
  saveCustomLayout: (layout: CustomLayout) => void;
  loadCustomLayout: (id: string) => CustomLayout | undefined;
  deleteCustomLayout: (id: string) => void;
  setSplitViewContent: (content: 'mcdu' | 'checklist' | 'flight-plan' | 'system-status') => void;

  // Autopilot System (DO-178B: Deterministic Flight Control)
  autopilotState: {
    ap1Engaged: boolean;
    ap2Engaged: boolean;
    fdEngaged: boolean;
    athrEngaged: boolean;
    lateralMode: 'OFF' | 'HDG' | 'TRK' | 'NAV' | 'LOC' | 'APP' | 'LAND' | 'GA';
    lateralArmed: 'OFF' | 'LOC' | 'APP' | 'NAV';
    verticalMode: 'OFF' | 'ALT' | 'ALT_CAPTURE' | 'VS' | 'FPA' | 'CLB' | 'DES' | 'GS' | 'FLARE';
    verticalArmed: 'OFF' | 'ALT' | 'GS';
    autoThrustMode: 'OFF' | 'TOGA' | 'FLX' | 'MCT' | 'CLB' | 'CRUISE' | 'IDLE' | 'SPEED' | 'MACH';
    targetAltitude: number;
    targetSpeed: number;
    targetMach: number;
    targetHeading: number;
    targetVerticalSpeed: number;
    targetFPA: number;
  };

  // Autopilot Actions
  engageAP1: () => void;
  disengageAP1: () => void;
  engageAP2: () => void;
  disengageAP2: () => void;
  toggleFD: () => void;
  toggleATHR: () => void;
  setAutopilotLateralMode: (mode: 'OFF' | 'HDG' | 'TRK' | 'NAV' | 'LOC' | 'APP' | 'LAND' | 'GA') => void;
  setAutopilotVerticalMode: (mode: 'OFF' | 'ALT' | 'ALT_CAPTURE' | 'VS' | 'FPA' | 'CLB' | 'DES' | 'GS' | 'FLARE') => void;
  setAutoThrustMode: (mode: 'OFF' | 'TOGA' | 'FLX' | 'MCT' | 'CLB' | 'CRUISE' | 'IDLE' | 'SPEED' | 'MACH') => void;
  updateAutopilotTargets: (targets: Partial<{
    targetAltitude: number;
    targetSpeed: number;
    targetMach: number;
    targetHeading: number;
    targetVerticalSpeed: number;
    targetFPA: number;
  }>) => void;
}

// Default values
const defaultFlightData: FlightData = {
  departure: 'EDDF',
  destination: 'LFPG',
  cruiseAltitude: 32000,
  tripFuel: 8500,
  reserve: 2000,
  alternateFuel: 800,
  finalReserve: 1500,
  zeroFuelWeight: 58000,
  passengers: 150,
  cargo: 2000,
  costIndex: 35,
  alternate: 'EBBR',
  flightNumber: 'LH1234',
  callsign: 'DLH1234'
};

const defaultEFISSettings: EFISSettings = {
  range: 80,
  mode: 'ARC',
  weatherOverlay: false,
  terrainOverlay: false,
  trafficOverlay: false,
  vorOverlay: true,
  ndbOverlay: false,
  waypointOverlay: true,
  qnh: 1013,
  wxrGain: 50,
  wxrTilt: 0,
};

const defaultFMSState: FMSState = {
  currentPage: 'init',
  scratchpad: '',
  scratchpadError: false,
  selectedLine: null,
  waypoints: [
    { name: 'EDDF', lat: 50.0379, lon: 8.5622, altitude: 0, speed: 0 },
    { name: 'LBU', lat: 50.8667, lon: 8.0833, altitude: 15000, speed: 250 },
    { name: 'KRH', lat: 51.2833, lon: 6.9167, altitude: 32000, speed: 280 },
    { name: 'LFPG', lat: 49.0097, lon: 2.5479, altitude: 0, speed: 0 }
  ],
  scrollOffset: 0
};

const defaultControlsState: ControlsState = {
  pitch: 2.5,
  roll: 0,
  yaw: 0,
  heading: 284,
  ias: 270,
  altitude: 32000,
  vsi: 0,
  mach: 0.78,
  groundSpeed: 450,
  engine1Thrust: 30,
  engine2Thrust: 30,
  fdActive: true,
  ap1Active: false,
  ap2Active: false,
  athrActive: false,
  locActive: false,
  apprArmed: false,
  speedMode: "MANAGED",
  headingMode: "MANAGED",
  altitudeMode: "MANAGED",
  selectedSpeed: 280,
  selectedHeading: 284,
  selectedAltitude: 5000,
  verticalSpeed: 0,
  throttleLock: false,

  // Enhanced Autopilot State
  lateralMode: 'NAV',
  lateralArmed: 'OFF',
  verticalMode: 'ALT',
  verticalArmed: 'OFF',
  autoThrustMode: 'SPEED',

  // FCU Selected Values
  selectedMach: 0.78,
  selectedVS: 0,
  selectedFPA: 0,
  altitudeIncrement: 100,
  fcuMode: 'HDG_VS',
  showMetricAlt: false,
  expedActive: false,
  speedIsMach: false,

  // Autopilot Constraints
  speedConstraint: null,
  altitudeConstraint: null,

  // V-Speeds (Takeoff)
  v1: 140,
  vr: 145,
  v2: 150,
  vapp: 135,

  // Speed Protection Values (realistic A320 cruise values)
  vLs: 210,           // Lowest Selectable Speed
  vMax: 350,          // MMO equivalent at cruise
  vAlphaProt: 200,    // Alpha Protection Speed
  vAlphaMax: 185,     // Alpha Max Speed
  vStallWarn: 190,    // Stall Warning Speed
  greenDot: 220,      // Green Dot (clean config)
  slatRetract: 180,   // S speed
  flapRetract: 195,   // F speed
  vFeNext: 230,       // Next flap limit speed

  // Speed Trend
  speedTrend: 0,      // kt/s

  // Flight law status
  normalLawActive: true,
};


const defaultEngineData: EngineData = {
  n1Left: 0,
  n1Right: 0,
  egtLeft: 0,
  egtRight: 0,
  fuelFlowLeft: 0,
  fuelFlowRight: 0,
  oilPressureLeft: 0,
  oilPressureRight: 0,
  oilTempLeft: 0,
  oilTempRight: 0,
  vibrationLeft: 0,
  vibrationRight: 0
};

const defaultDisplayToggles: DisplayToggles = {
  showPfd: false,
  showNd: true,
  showMCDU: true,
  showBasicInstruments: false,
  showWeather: false,
  showEFISPanel: false,
  showControlPanel: false
};

const defaultSystemsState: SystemsState = {
  hydraulic: {
    green: true,
    yellow: true,
    blue: true,
  },
  electrical: {
    gen1: true,
    gen2: true,
    apu: false,
  },
  gnss: {
    active: true,
    drift: 0,
  },
};

const defaultWeatherState: WeatherState = {
  windHeading: 270,
  windSpeed: 10,
  turbulence: 2,
};

const defaultInstructorState: InstructorState = {
  isActive: false,
  failuresInjected: [],
  weatherOverride: false,
};

const defaultLayoutState: LayoutState = {
  currentMode: 'full',
  customLayouts: [],
  splitViewContent: 'mcdu',
};

const defaultAutopilotState = {
  ap1Engaged: false,
  ap2Engaged: false,
  fdEngaged: false,
  athrEngaged: false,
  lateralMode: 'OFF' as const,
  lateralArmed: 'OFF' as const,
  verticalMode: 'OFF' as const,
  verticalArmed: 'OFF' as const,
  autoThrustMode: 'OFF' as const,
  targetAltitude: 10000,
  targetSpeed: 250,
  targetMach: 0.78,
  targetHeading: 0,
  targetVerticalSpeed: 0,
  targetFPA: 0,
};

// Create store
export const useFMSStore = create<FMSStore>()(
  persist(
    (set, get) => ({
  // Setup
  setupComplete: false,
  setSetupComplete: (complete) => set({ setupComplete: complete }),

  // Flight Data
  flightData: defaultFlightData,
  setFlightData: (key, value) =>
    set((state) => ({
      flightData: { ...state.flightData, [key]: value }
    })),

  // ATC Messages
  atcMessages: [
    { time: '12:34', from: 'EDDF TWR', message: 'A320, CLEARED FOR TAKEOFF RWY 25C' }
  ],
  addATCMessage: (message) =>
    set((state) => {
      const time = new Date().toISOString().substr(11, 5);
      return {
        atcMessages: [...state.atcMessages, { ...message, time }]
      };
    }),

  // Flight Phase & Mode
  flightPhase: 'preflight',
  setFlightPhase: (phase) => set({ flightPhase: phase }),
  flightMode: 'crz',
  setFlightMode: (mode) => set({ flightMode: mode }),

  // EFIS Settings
  efisSettings: defaultEFISSettings,
  setEfisSettings: (settings) =>
    set((state) => ({
      efisSettings: { ...state.efisSettings, ...settings }
    })),

  // FMS State
  fmsState: defaultFMSState,
  setFMSState: (state) =>
    set((prev) => ({
      fmsState: { ...prev.fmsState, ...state }
    })),
  setFMSPage: (page) =>
    set((state) => ({
      fmsState: { ...state.fmsState, currentPage: page }
    })),
  updateScratchpad: (value) =>
    set((state) => ({
      fmsState: { ...state.fmsState, scratchpad: value.slice(0, 24), scratchpadError: false }
    })),
  setScratchpadError: (error) =>
    set((state) => {
      const newState = { fmsState: { ...state.fmsState, scratchpadError: error } };
      if (error) {
        setTimeout(() => {
          set((state) => ({ fmsState: { ...state.fmsState, scratchpadError: false } }));
        }, 2000);
      }
      return newState;
    }),
  clearScratchpad: () =>
    set((state) => ({
      fmsState: { ...state.fmsState, scratchpad: '', scratchpadError: false }
    })),
  selectLine: (line) =>
    set((state) => ({
      fmsState: { ...state.fmsState, selectedLine: line }
    })),
  addWaypoint: (waypoint) =>
    set((state) => ({
      fmsState: { ...state.fmsState, waypoints: [...state.fmsState.waypoints, waypoint] }
    })),
  removeWaypoint: (index) =>
    set((state) => ({
      fmsState: {
        ...state.fmsState,
        waypoints: state.fmsState.waypoints.filter((_, i) => i !== index)
      }
    })),
  handleLSK: (side, index) => {
    const state = get();
    const { currentPage, scratchpad, scrollOffset, waypoints } = state.fmsState;

    const consumeScratchpad = () => set((s) => ({ fmsState: { ...s.fmsState, scratchpad: '' } }));
    const showError = () => state.setScratchpadError(true);

    // A320 Neo validation helpers
    const isValidICAO = (code: string) => /^[A-Z]{4}$/.test(code);
    const isValidFL = (fl: number) => fl >= 0 && fl <= 410;
    const isValidCostIndex = (ci: number) => ci >= 0 && ci <= 999;

    if (currentPage === 'init') {
      if (side === 'L') {
        switch (index) {
          case 0: // L1: FROM/TO (A320 Neo standard)
            if (scratchpad.includes('/')) {
              const [dep, dest] = scratchpad.split('/');
              if (dep && dest && isValidICAO(dep.toUpperCase()) && isValidICAO(dest.toUpperCase())) {
                set((s) => ({ flightData: { ...s.flightData, departure: dep.toUpperCase(), destination: dest.toUpperCase() } }));
                consumeScratchpad();
              } else showError();
            } else if (scratchpad === '') {
              set((s) => ({ flightData: { ...s.flightData, departure: '', destination: '' } }));
            } else showError();
            break;
          case 1: // L2: ALTN
            if (scratchpad && isValidICAO(scratchpad.toUpperCase())) {
              set((s) => ({ flightData: { ...s.flightData, alternate: scratchpad.toUpperCase() } }));
              consumeScratchpad();
            } else if (scratchpad === '') {
              set((s) => ({ flightData: { ...s.flightData, alternate: '' } }));
            } else if (scratchpad) showError();
            break;
          case 2: // L3: FLT NBR
            if (scratchpad && scratchpad.length <= 8) {
              set((s) => ({ flightData: { ...s.flightData, flightNumber: scratchpad.toUpperCase() } }));
              consumeScratchpad();
            } else if (scratchpad === '') {
              set((s) => ({ flightData: { ...s.flightData, flightNumber: '' } }));
            } else if (scratchpad) showError();
            break;
        }
      } else if (side === 'R') {
        switch (index) {
          case 3: // R4: COST INDEX (A320 Neo position)
            const ci = Number(scratchpad);
            if (scratchpad && !isNaN(ci) && isValidCostIndex(ci)) {
              set((s) => ({ flightData: { ...s.flightData, costIndex: ci } }));
              consumeScratchpad();
            } else if (scratchpad === '') {
              set((s) => ({ flightData: { ...s.flightData, costIndex: 0 } }));
            } else if (scratchpad) showError();
            break;
          case 4: // R5: CRZ FL (A320 Neo position)
            if (scratchpad) {
              let alt = 0;
              if (scratchpad.startsWith('FL')) {
                alt = Number(scratchpad.substring(2)) * 100;
              } else {
                const num = Number(scratchpad);
                alt = num < 1000 ? num * 100 : num;
              }
              const flightLevel = Math.floor(alt / 100);
              if (!isNaN(alt) && isValidFL(flightLevel)) {
                set((s) => ({ flightData: { ...s.flightData, cruiseAltitude: alt } }));
                consumeScratchpad();
              } else showError();
            } else if (scratchpad === '') {
              set((s) => ({ flightData: { ...s.flightData, cruiseAltitude: 0 } }));
            }
            break;
        }
      }
    } else if (currentPage === 'fpln') {
      if (side === 'L') {
        const targetIndex = scrollOffset + index;
        if (scratchpad === 'CLR') {
          if (targetIndex < waypoints.length) {
            set(s => ({
              fmsState: {
                ...s.fmsState,
                waypoints: s.fmsState.waypoints.filter((_, i) => i !== targetIndex),
                scratchpad: ''
              }
            }));
          }
        } else if (scratchpad) {
          const newWaypoint: Waypoint = {
            name: scratchpad.toUpperCase(),
            lat: 0,
            lon: 0,
            altitude: 0,
            speed: 0
          };
          const newWaypoints = [...waypoints];
          newWaypoints.splice(targetIndex, 0, newWaypoint);
          set(s => ({ fmsState: { ...s.fmsState, waypoints: newWaypoints, scratchpad: '' } }));
        }
      }
    } else if (currentPage === 'init_b') {
      // INIT B Page Logic
      if (side === 'R') {
        const val = parseFloat(scratchpad);
        switch (index) {
          case 0: // R1: ZFW/ZFWCG (e.g., 55.0/28.5)
            // For now, simple parsing of ZFW. 
            // Real Airbus: ZFW is in tons. Store uses Kg? 
            // Default 58000 suggests Kg. 
            if (scratchpad.includes('/')) {
              const [zfw, cg] = scratchpad.split('/');
              const weight = parseFloat(zfw) * 1000;
              if (!isNaN(weight) && weight > 0 && weight < 100000) {
                set(s => ({ flightData: { ...s.flightData, zeroFuelWeight: weight } }));
                consumeScratchpad();
              } else showError();
            } else if (!isNaN(val)) {
              // Assuming input is Tons if small number, Kg if large?
              // Standard manual entry is Tons (e.g. 55.4).
              const weight = val < 200 ? val * 1000 : val;
              set(s => ({ flightData: { ...s.flightData, zeroFuelWeight: weight } }));
              consumeScratchpad();
            } else if (scratchpad) showError();
            break;

          case 1: // R2: BLOCK FUEL (e.g., 5.2)
            if (!isNaN(val) && val > 0 && val < 100) { // Max 100 tons
              // Calculated: Trip = Block - (Rsv + Altn + Final)
              // We'll update Trip Fuel to match the Block Fuel entry
              const currentReserves = state.flightData.reserve + state.flightData.alternateFuel + state.flightData.finalReserve; // Kg
              const newBlockKg = val * 1000;
              let newTrip = newBlockKg - currentReserves;
              if (newTrip < 0) newTrip = 0; // Clamp

              set(s => ({ flightData: { ...s.flightData, tripFuel: newTrip } }));
              consumeScratchpad();
            } else if (scratchpad) showError();
            break;
        }
      }
    } else if (currentPage === 'perf') {
      if (side === 'L') {
        const v1 = Number(scratchpad);
        const vr = Number(scratchpad);
        const v2 = Number(scratchpad);
        const currentV1 = state.controlsState.v1;
        const currentVR = state.controlsState.vr;

        switch (index) {
          case 0: // V1 (100-185 kts for A320 Neo)
            if (scratchpad && !isNaN(v1) && v1 >= 100 && v1 <= 185) {
              set(s => ({ controlsState: { ...s.controlsState, v1 } }));
              consumeScratchpad();
            } else if (scratchpad === '') {
              set(s => ({ controlsState: { ...s.controlsState, v1: 0 } }));
            } else if (scratchpad) showError();
            break;
          case 1: // VR (V1 + 5 minimum)
            if (scratchpad && !isNaN(vr) && vr >= currentV1 + 5 && vr <= 190) {
              set(s => ({ controlsState: { ...s.controlsState, vr } }));
              consumeScratchpad();
            } else if (scratchpad === '') {
              set(s => ({ controlsState: { ...s.controlsState, vr: 0 } }));
            } else if (scratchpad) showError();
            break;
          case 2: // V2 (VR + 10 minimum)
            if (scratchpad && !isNaN(v2) && v2 >= currentVR + 10 && v2 <= 200) {
              set(s => ({ controlsState: { ...s.controlsState, v2 } }));
              consumeScratchpad();
            } else if (scratchpad === '') {
              set(s => ({ controlsState: { ...s.controlsState, v2: 0 } }));
            } else if (scratchpad) showError();
            break;
        }
      }
    }
  },
  scrollUp: () => set(s => ({
    fmsState: {
      ...s.fmsState,
      scrollOffset: Math.max(0, s.fmsState.scrollOffset - 1)
    }
  })),
  scrollDown: () => set(s => {
    const maxOffset = Math.max(0, s.fmsState.waypoints.length - 5);
    return {
      fmsState: {
        ...s.fmsState,
        scrollOffset: Math.min(maxOffset, s.fmsState.scrollOffset + 1)
      }
    };
  }),

  // Controls State
  controlsState: defaultControlsState,
  setControlsState: (state) =>
    set((prev) => ({
      controlsState: { ...prev.controlsState, ...state }
    })),

  // Engine Data
  engineData: defaultEngineData,
  setEngineData: (data) => set({ engineData: data }),
  engineStatus: [true, true],
  setEngineStatus: (status) => set({ engineStatus: status }),

  // Display Toggles
  displayToggles: defaultDisplayToggles,
  setDisplayToggle: (toggle, value) =>
    set((state) => ({
      displayToggles: { ...state.displayToggles, [toggle]: value }
    })),

  // Telemetry & Recording
  replayBuffer: [],
  addTelemetrySnapshot: (snapshot) =>
    set((state) => ({
      replayBuffer: [...state.replayBuffer, snapshot]
    })),
  clearReplayBuffer: () => set({ replayBuffer: [] }),

  // Systems State
  systemsState: defaultSystemsState,
  setSystemsState: (state) =>
    set((prev) => ({
      systemsState: { ...prev.systemsState, ...state }
    })),

  // Weather State
  weatherState: defaultWeatherState,
  setWeatherState: (state) =>
    set((prev) => ({
      weatherState: { ...prev.weatherState, ...state }
    })),

  // Instructor State
  instructorState: defaultInstructorState,
  setInstructorState: (state) =>
    set((prev) => ({
      instructorState: { ...prev.instructorState, ...state }
    })),
  injectFailure: (failure) =>
    set((state) => ({
      instructorState: {
        ...state.instructorState,
        failuresInjected: [...state.instructorState.failuresInjected, failure]
      }
    })),
  removeFailure: (failure) =>
    set((state) => ({
      instructorState: {
        ...state.instructorState,
        failuresInjected: state.instructorState.failuresInjected.filter(f => f !== failure)
      }
    })),

  // Flight Sessions
  flightSessions: [],
  saveCurrentSession: () =>
    set((state) => {
      const session: FlightSession = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        telemetry: state.replayBuffer,
      };
      const sessions = [...state.flightSessions, session].slice(-10);
      localStorage.setItem('fms-sessions', JSON.stringify(sessions));
      return { flightSessions: sessions };
    }),
  loadSession: (id) =>
    set((state) => {
      const session = state.flightSessions.find(s => s.id === id);
      if (session) {
        return { replayBuffer: session.telemetry };
      }
      return state;
    }),

  // Layout Management (DO-178B: Deterministic State Updates)
  layoutState: defaultLayoutState,

  setInterfaceMode: (mode) =>
    set((state) => ({
      layoutState: { ...state.layoutState, currentMode: mode }
    })),

  saveCustomLayout: (layout) =>
    set((state) => {
      const existing = state.layoutState.customLayouts.findIndex(l => l.id === layout.id);
      let updatedLayouts: CustomLayout[];

      if (existing >= 0) {
        updatedLayouts = [...state.layoutState.customLayouts];
        updatedLayouts[existing] = layout;
      } else {
        updatedLayouts = [...state.layoutState.customLayouts, layout];
      }

      // DO-178B: Enforce maximum 3 layouts constraint
      return {
        layoutState: {
          ...state.layoutState,
          customLayouts: updatedLayouts.slice(0, 3)
        }
      };
    }),

  loadCustomLayout: (id) => {
    const state = get();
    return state.layoutState.customLayouts.find(l => l.id === id);
  },

  deleteCustomLayout: (id) =>
    set((state) => ({
      layoutState: {
        ...state.layoutState,
        customLayouts: state.layoutState.customLayouts.filter(l => l.id !== id)
      }
    })),

  setSplitViewContent: (content) =>
    set((state) => ({
      layoutState: { ...state.layoutState, splitViewContent: content }
    })),

  // Autopilot System (DO-178B: Deterministic Flight Control)
  autopilotState: defaultAutopilotState,

  engageAP1: () =>
    set((state) => {
      // DO-178B: AP1 can only engage if FD is active
      if (state.autopilotState.fdEngaged) {
        return {
          autopilotState: { ...state.autopilotState, ap1Engaged: true }
        };
      }
      return state;
    }),

  disengageAP1: () =>
    set((state) => ({
      autopilotState: { ...state.autopilotState, ap1Engaged: false }
    })),

  engageAP2: () =>
    set((state) => {
      // DO-178B: AP2 can only engage if FD and AP1 are active
      if (state.autopilotState.fdEngaged && state.autopilotState.ap1Engaged) {
        return {
          autopilotState: { ...state.autopilotState, ap2Engaged: true }
        };
      }
      return state;
    }),

  disengageAP2: () =>
    set((state) => ({
      autopilotState: { ...state.autopilotState, ap2Engaged: false }
    })),

  toggleFD: () =>
    set((state) => {
      const newFdState = !state.autopilotState.fdEngaged;
      // DO-178B: Disengaging FD must disengage all autopilots
      if (!newFdState) {
        return {
          autopilotState: {
            ...state.autopilotState,
            fdEngaged: false,
            ap1Engaged: false,
            ap2Engaged: false
          }
        };
      }
      return {
        autopilotState: { ...state.autopilotState, fdEngaged: true }
      };
    }),

  toggleATHR: () =>
    set((state) => {
      const newAthrState = !state.autopilotState.athrEngaged;
      // DO-178B: Disengaging ATHR resets autothrust mode
      if (!newAthrState) {
        return {
          autopilotState: {
            ...state.autopilotState,
            athrEngaged: false,
            autoThrustMode: 'OFF'
          }
        };
      }
      return {
        autopilotState: { ...state.autopilotState, athrEngaged: true }
      };
    }),

  setAutopilotLateralMode: (mode) =>
    set((state) => ({
      autopilotState: { ...state.autopilotState, lateralMode: mode }
    })),

  setAutopilotVerticalMode: (mode) =>
    set((state) => ({
      autopilotState: { ...state.autopilotState, verticalMode: mode }
    })),

  setAutoThrustMode: (mode) =>
    set((state) => {
      // DO-178B: Setting autothrust mode engages ATHR
      return {
        autopilotState: {
          ...state.autopilotState,
          autoThrustMode: mode,
          athrEngaged: mode !== 'OFF'
        }
      };
    }),

  updateAutopilotTargets: (targets) =>
    set((state) => ({
      autopilotState: { ...state.autopilotState, ...targets }
    }))
}), {
  name: 'fms-trainer-storage',
  storage: createJSONStorage(() => localStorage),
}));

// Export alias for convenience
export const useStore = useFMSStore;
