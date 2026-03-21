import { useEffect, useRef } from 'react';
import { useFMSStore } from '@/state/store';

interface TelemetryData {
  pitch: number;
  roll: number;
  heading: number;
  ias: number;
  altitude: number;
  vsi: number;
  mach: number;
  groundSpeed: number;
}

// Deterministic telemetry generation based on flight phase
const generateTelemetry = (
  phase: string,
  time: number,
  seed: number = 0
): TelemetryData => {
  const seededRandom = (offset: number) => {
    const x = Math.sin(seed + offset + time * 0.001) * 10000;
    return x - Math.floor(x);
  };

  const baseData: Record<string, Partial<TelemetryData>> = {
    preflight: {
      pitch: 0,
      roll: 0,
      heading: 0,
      ias: 0,
      altitude: 0,
      vsi: 0,
      mach: 0,
      groundSpeed: 0,
    },
    taxi: {
      pitch: seededRandom(1) * 2 - 1,
      roll: seededRandom(2) * 3 - 1.5,
      heading: 45 + seededRandom(3) * 10,
      ias: 15 + seededRandom(4) * 5,
      altitude: 150,
      vsi: 0,
      mach: 0,
      groundSpeed: 18,
    },
    takeoff: {
      pitch: 15 + seededRandom(1) * 3,
      roll: seededRandom(2) * 2,
      heading: 90,
      ias: 160 + time * 0.5,
      altitude: 150 + time * 2,
      vsi: 2000 + seededRandom(3) * 200,
      mach: 0.28 + time * 0.0001,
      groundSpeed: 165,
    },
    climb: {
      pitch: 12 + seededRandom(1) * 2,
      roll: seededRandom(2) * 1.5,
      heading: 120 + seededRandom(3) * 5,
      ias: 250 + seededRandom(4) * 10,
      altitude: 15000 + time * 10,
      vsi: 1800 + seededRandom(5) * 300,
      mach: 0.72,
      groundSpeed: 280,
    },
    cruise: {
      pitch: 2.5 + seededRandom(1) * 0.5,
      roll: seededRandom(2) * 1,
      heading: 284 + seededRandom(3) * 2,
      ias: 270 + seededRandom(4) * 5,
      altitude: 32000 + seededRandom(5) * 100,
      vsi: seededRandom(6) * 100 - 50,
      mach: 0.78,
      groundSpeed: 450,
    },
    descent: {
      pitch: -3 + seededRandom(1) * 1,
      roll: seededRandom(2) * 2,
      heading: 180 + seededRandom(3) * 5,
      ias: 290 + seededRandom(4) * 10,
      altitude: 18000 - time * 8,
      vsi: -1500 + seededRandom(5) * 300,
      mach: 0.75,
      groundSpeed: 350,
    },
    approach: {
      pitch: -2 + seededRandom(1) * 0.5,
      roll: seededRandom(2) * 1.5,
      heading: 270 + seededRandom(3) * 3,
      ias: 160 + seededRandom(4) * 5,
      altitude: 2500 - time * 5,
      vsi: -700 + seededRandom(5) * 100,
      mach: 0.35,
      groundSpeed: 170,
    },
    landing: {
      pitch: 3 + seededRandom(1) * 1,
      roll: seededRandom(2) * 0.5,
      heading: 270,
      ias: 140 - time * 0.1,
      altitude: Math.max(50, 500 - time * 2),
      vsi: -600 + seededRandom(3) * 50,
      mach: 0.25,
      groundSpeed: 145,
    },
    postflight: {
      pitch: 0,
      roll: 0,
      heading: 270,
      ias: 0,
      altitude: 50,
      vsi: 0,
      mach: 0,
      groundSpeed: 0,
    },
  };

  return baseData[phase] as TelemetryData || baseData.cruise as TelemetryData;
};

export const useTelemetrySim = (updateFrequency: 'high' | 'low' = 'high') => {
  const frameRef = useRef<number>();
  const lastUpdateRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  
  const flightPhase = useFMSStore((state) => state.flightPhase);
  const setControlsState = useFMSStore((state) => state.setControlsState);

  useEffect(() => {
    const updateInterval = updateFrequency === 'high' ? 16.67 : 100; // 60Hz or 10Hz

    const animate = (timestamp: number) => {
      if (timestamp - lastUpdateRef.current >= updateInterval) {
        timeRef.current += timestamp - lastUpdateRef.current;
        
        const telemetry = generateTelemetry(flightPhase, timeRef.current);
        
        setControlsState({
          pitch: telemetry.pitch,
          roll: telemetry.roll,
          heading: telemetry.heading,
          ias: telemetry.ias,
          altitude: telemetry.altitude,
          vsi: telemetry.vsi,
          mach: telemetry.mach,
          groundSpeed: telemetry.groundSpeed,
        });

        lastUpdateRef.current = timestamp;
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [flightPhase, updateFrequency, setControlsState]);
};
