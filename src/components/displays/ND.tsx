import React, { useMemo, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useFMSStore } from "@/state/store";
import { generateWeatherCells, generateTrafficTargets, generateTerrain } from "@/lib/ndMocks";
import { soundSystem } from "@/lib/soundSystem";
import RoseMode from "./ND/modes/RoseMode";
import ArcMode from "./ND/modes/ArcMode";
import PlanMode from "./ND/modes/PlanMode";
import NavMode from "./ND/modes/NavMode";
import ILSMode from "./ND/modes/ILSMode";
import { StandardButton } from "@/components/ui/StandardButton";

interface NDProps {
  className?: string;
}

const ND: React.FC<NDProps> = ({ className }) => {
  const { efisSettings, fmsState, controlsState, setEfisSettings } = useFMSStore();
  const {
    range = 80,
    mode = "ARC",
    weatherOverlay,
    terrainOverlay,
    trafficOverlay,
    waypointOverlay,
    wxrGain = 50,
    wxrTilt = 0,
  } = efisSettings;
  const { waypoints = [] } = fmsState;
  const { heading = 284, altitude = 32000, groundSpeed = 450 } = controlsState;

  // Performance: Throttle updates to 10Hz
  const lastUpdateRef = useRef(0);
  const frameRef = useRef<number>();
  const [renderTick, setRenderTick] = React.useState(0);

  useEffect(() => {
    const throttledUpdate = (timestamp: number) => {
      if (timestamp - lastUpdateRef.current >= 100) {
        lastUpdateRef.current = timestamp;
        setRenderTick((prev) => prev + 1);
      }
      frameRef.current = requestAnimationFrame(throttledUpdate);
    };

    frameRef.current = requestAnimationFrame(throttledUpdate);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  // Aircraft position (mock)
  const aircraftPos = useMemo(
    () => ({
      lat: 50.0379,
      lon: 8.5622,
      heading,
      altitude,
    }),
    [heading, altitude]
  );

  // Generate overlays
  const weatherCells = useMemo(() => {
    if (!weatherOverlay) return [];
    const baseCells = generateWeatherCells(aircraftPos, range, 12345);
    const windDir = 270;
    const windSpeed = 22;

    return baseCells.map(cell => {
      const driftTime = renderTick * 0.1;
      const driftDistance = (windSpeed / 3600) * driftTime;
      const driftAngle = cell.angle + (cell.drift * driftTime);
      const gainThreshold = 0.9 - (wxrGain / 100) * 0.7;
      const adjustedIntensity = Math.max(0, (cell.intensity - gainThreshold) / (1 - gainThreshold));
      const tiltFactor = 1 - Math.abs(wxrTilt) * 0.02;

      return {
        ...cell,
        angle: driftAngle,
        distance: cell.distance + driftDistance,
        intensity: adjustedIntensity * tiltFactor,
      };
    }).filter(cell => cell.intensity > 0.1);
  }, [weatherOverlay, aircraftPos, range, renderTick, wxrGain, wxrTilt]);

  const trafficTargets = useMemo(
    () => (trafficOverlay ? generateTrafficTargets(aircraftPos, range, 54321) : []),
    [trafficOverlay, aircraftPos, range]
  );

  const terrainPatches = useMemo(
    () => (terrainOverlay ? generateTerrain(aircraftPos, range, 20, 98765) : []),
    [terrainOverlay, aircraftPos, range]
  );

  // Range options
  const rangeOptions = [5, 10, 20, 40, 80, 160, 320];

  const changeRange = (newRange: number) => {
    soundSystem.play('button-click');
    setEfisSettings({ range: newRange });
  };

  const changeMode = (newMode: typeof mode) => {
    soundSystem.play('button-press');
    setEfisSettings({ mode: newMode });
  };

  const toggleOverlay = (overlay: 'weather' | 'terrain' | 'traffic' | 'waypoint') => {
    soundSystem.play('button-click');
    switch (overlay) {
      case 'weather':
        setEfisSettings({ weatherOverlay: !weatherOverlay });
        break;
      case 'terrain':
        setEfisSettings({ terrainOverlay: !terrainOverlay });
        break;
      case 'traffic':
        setEfisSettings({ trafficOverlay: !trafficOverlay });
        break;
      case 'waypoint':
        setEfisSettings({ waypointOverlay: !waypointOverlay });
        break;
    }
  };

  return (
    <div className={cn("relative w-full h-full overflow-hidden", className)} style={{ backgroundColor: '#000000', margin: 0, padding: 0 }}>
      {/* Main Display SVG */}
      <div className="relative z-10 h-full w-full">
        <svg width="100%" height="100%" viewBox="0 0 500 500" preserveAspectRatio="xMidYMid meet" style={{ display: 'block' }}>
          {mode === "ROSE" && (
            <RoseMode
              range={range}
              heading={heading}
              waypoints={waypoints}
              weatherCells={weatherCells}
              terrainPatches={terrainPatches}
              trafficTargets={trafficTargets}
              showWeather={weatherOverlay}
              showTerrain={terrainOverlay}
              showTraffic={trafficOverlay}
              showConstraints={waypointOverlay}
            />
          )}
          {mode === "ARC" && (
            <ArcMode
              range={range}
              heading={heading}
              waypoints={waypoints}
              weatherCells={weatherCells}
              terrainPatches={terrainPatches}
              trafficTargets={trafficTargets}
              showWeather={weatherOverlay}
              showTerrain={terrainOverlay}
              showTraffic={trafficOverlay}
              showConstraints={waypointOverlay}
            />
          )}
          {mode === "PLAN" && (
            <PlanMode range={range} waypoints={waypoints} showConstraints={waypointOverlay} />
          )}
          {mode === "NAV" && (
            <NavMode range={range} heading={heading} selectedVor="FRA" vorFreq="114.20" />
          )}
          {mode === "ILS" && (
            <ILSMode range={range} heading={heading} ilsFreq="110.30" runway="25L" />
          )}
        </svg>

        {/* Top-Left: Mode Display */}
        <div className="absolute top-4 left-4 px-2 py-1 bg-black/80 border border-display-cyan">
          <span className="text-sm font-mono font-bold text-display-cyan">{mode}</span>
        </div>

        {/* Top-Right: Range Display */}
        <div className="absolute top-4 right-4 px-2 py-1 bg-black/80 border border-display-green">
          <span className="text-sm font-mono font-bold text-display-green">{range} NM</span>
        </div>

        {/* Bottom-Center: Heading Readout */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-black border-2 border-display-amber">
          <span className="text-xl font-mono font-bold tabular-nums text-white">
            {Math.round(heading).toString().padStart(3, '0')}°
          </span>
        </div>

        {/* Bottom-Left: GS Display */}
        <div className="absolute bottom-4 left-4 px-2 py-1 bg-black/80 border border-display-green">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-display-green">GS</span>
            <span className="text-sm font-mono font-bold text-white">{groundSpeed} KT</span>
          </div>
        </div>

        {/* Bottom-Right: Wind Display */}
        <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/80 border border-display-green">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-mono text-display-green">270°/22KT</span>
            {weatherOverlay && (
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="text-display-amber">G:{wxrGain}</span>
                <span className="text-display-cyan">T:{wxrTilt > 0 ? '+' : ''}{wxrTilt}°</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Controls Panel - Bottom */}
      <div className="absolute bottom-16 left-0 right-0 flex justify-center gap-2 px-4 py-2 bg-cockpit-panel/95 border-t-2 border-cockpit-bezel">
        {/* Mode Buttons */}
        <div className="flex gap-1">
          <StandardButton
            variant={mode === "ARC" ? "primary" : "secondary"}
            size="sm"
            onClick={() => changeMode("ARC")}
          >
            ARC
          </StandardButton>
          <StandardButton
            variant={mode === "ROSE" ? "primary" : "secondary"}
            size="sm"
            onClick={() => changeMode("ROSE")}
          >
            ROSE
          </StandardButton>
          <StandardButton
            variant={mode === "PLAN" ? "primary" : "secondary"}
            size="sm"
            onClick={() => changeMode("PLAN")}
          >
            PLAN
          </StandardButton>
          <StandardButton
            variant={mode === "NAV" ? "primary" : "secondary"}
            size="sm"
            onClick={() => changeMode("NAV")}
          >
            NAV
          </StandardButton>
          <StandardButton
            variant={mode === "ILS" ? "primary" : "secondary"}
            size="sm"
            onClick={() => changeMode("ILS")}
          >
            ILS
          </StandardButton>
        </div>

        {/* Range Selector */}
        <div className="flex gap-1 ml-4">
          {rangeOptions.map((r) => (
            <StandardButton
              key={r}
              variant={range === r ? "primary" : "secondary"}
              size="sm"
              onClick={() => changeRange(r)}
            >
              {r}
            </StandardButton>
          ))}
        </div>

        {/* Overlay Toggles */}
        <div className="flex gap-1 ml-4">
          <StandardButton
            variant={weatherOverlay ? "primary" : "secondary"}
            size="sm"
            onClick={() => toggleOverlay('weather')}
          >
            WXR
          </StandardButton>
          <StandardButton
            variant={terrainOverlay ? "primary" : "secondary"}
            size="sm"
            onClick={() => toggleOverlay('terrain')}
          >
            TERR
          </StandardButton>
          <StandardButton
            variant={trafficOverlay ? "primary" : "secondary"}
            size="sm"
            onClick={() => toggleOverlay('traffic')}
          >
            TCAS
          </StandardButton>
          <StandardButton
            variant={waypointOverlay ? "primary" : "secondary"}
            size="sm"
            onClick={() => toggleOverlay('waypoint')}
          >
            WPT
          </StandardButton>
        </div>
      </div>
    </div>
  );
};

export default ND;
