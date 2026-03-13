import { useEffect, useRef } from 'react';
import { useStore } from '@/state/store';

// Physics simulation hook with deterministic updates
export const usePhysicsSim = () => {
  const frameRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  
  const store = useStore();
  const stateRef = useRef(store.controlsState);
  
  // Update ref when state changes, but don't restart the loop
  useEffect(() => {
    stateRef.current = store.controlsState;
  }, [store.controlsState]);

  useEffect(() => {
    const simulate = (timestamp: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = timestamp;
      }
      
      const dt = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;
      
      // Limit to ~20 FPS for smoother, less jittery updates
      if (dt < 0.05) {
        frameRef.current = requestAnimationFrame(simulate);
        return;
      }
      
      const controlsState = stateRef.current;
      
      // Physics calculations
      const { 
        pitch, roll,
        altitude, ias, heading, vsi,
        engine1Thrust, engine2Thrust,
        ap1Active, selectedAltitude, selectedHeading
      } = controlsState;
      
      // Thrust effect on speed
      const avgThrust = (engine1Thrust + engine2Thrust) / 2;
      const thrustEffect = (avgThrust / 100) * 0.3;
      const dragEffect = 0.008 * Math.sqrt(altitude / 1000);
      
      let newIAS = ias + (thrustEffect - dragEffect) * dt * 100;
      newIAS = Math.max(0, Math.min(400, newIAS));
      
      // Pitch affects vertical speed
      let newVSI = vsi;
      if (!ap1Active) {
        newVSI = pitch * -30;
      } else {
        const altError = selectedAltitude - altitude;
        newVSI = Math.max(-6000, Math.min(6000, altError * 0.1));
      }
      
      // Update altitude based on vertical speed
      let newAltitude = altitude + (newVSI * dt / 60);
      newAltitude = Math.max(0, newAltitude);
      
      // Roll affects heading
      let newHeading = heading;
      if (!ap1Active) {
        const turnRate = roll * 0.05;
        newHeading = (heading + turnRate * dt + 360) % 360;
      } else {
        const hdgError = selectedHeading - heading;
        const normalizedError = hdgError > 180 ? hdgError - 360 : hdgError < -180 ? hdgError + 360 : hdgError;
        newHeading = (heading + normalizedError * 0.02 + 360) % 360;
      }
      
      // Mach calculation (simplified)
      const mach = ias / (661.47 - altitude * 0.004);
      
      // Ground speed (simplified - no wind)
      const groundSpeed = ias * (1 + altitude / 100000);
      
      store.setControlsState({
        ias: newIAS,
        altitude: newAltitude,
        vsi: newVSI,
        heading: newHeading,
        mach: Math.max(0, Math.min(1, mach)),
        groundSpeed
      });
      
      frameRef.current = requestAnimationFrame(simulate);
    };
    
    frameRef.current = requestAnimationFrame(simulate);
    
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [store]);
};
