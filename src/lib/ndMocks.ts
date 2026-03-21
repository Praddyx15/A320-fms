/**
 * ND Mock Data Generators
 * Deterministic mock data generation for Navigation Display overlays
 */

// Seeded PRNG (Mulberry32)
function mulberry32(seed: number) {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export interface WeatherCell {
  angle: number;
  distance: number;
  intensity: number; // 0-1 (0.3=green, 0.5=yellow, 0.7=red, 0.9=magenta)
  width: number;
  drift: number; // degrees per second
}

export interface TrafficTarget {
  id: string;
  callsign: string;
  angle: number;
  distance: number;
  altitude: number; // relative altitude in hundreds of feet
  verticalSpeed: number; // ft/min
  threat: 'none' | 'proximate' | 'traffic' | 'resolution';
}

export interface TerrainPatch {
  angle: number;
  distance: number;
  elevation: number; // relative elevation in feet (-1000 to +3000)
  size: number;
}

export interface AircraftPosition {
  lat: number;
  lon: number;
  heading: number;
  altitude: number;
}

/**
 * Generate deterministic weather cells
 */
export function generateWeatherCells(
  aircraftPos: AircraftPosition,
  range: number,
  seed: number = 12345
): WeatherCell[] {
  const rng = mulberry32(seed);
  const cells: WeatherCell[] = [];
  const numCells = 8 + Math.floor(rng() * 5); // 8-12 cells

  for (let i = 0; i < numCells; i++) {
    const angle = rng() * 360;
    const distance = (rng() * 0.7 + 0.2) * range; // 20%-90% of range
    const intensity = rng() * 0.7 + 0.2; // 0.2-0.9
    const width = 15 + rng() * 25; // 15-40 degrees
    const drift = (rng() - 0.5) * 0.5; // -0.25 to +0.25 deg/sec

    cells.push({
      angle,
      distance,
      intensity,
      width,
      drift,
    });
  }

  return cells;
}

/**
 * Generate deterministic traffic targets
 */
export function generateTrafficTargets(
  aircraftPos: AircraftPosition,
  range: number,
  seed: number = 54321
): TrafficTarget[] {
  const rng = mulberry32(seed);
  const targets: TrafficTarget[] = [];
  const numTargets = 3 + Math.floor(rng() * 3); // 3-5 targets

  const callsigns = ['BAW123', 'DLH456', 'AFR789', 'UAL234', 'AAL567'];

  for (let i = 0; i < numTargets; i++) {
    const angle = rng() * 360;
    const distance = (rng() * 0.6 + 0.15) * range; // 15%-75% of range
    const altitude = Math.floor((rng() - 0.5) * 40) * 100; // -2000 to +2000 ft in 100s
    const verticalSpeed = Math.floor((rng() - 0.5) * 3000); // -1500 to +1500 ft/min
    
    // Determine threat level based on distance and altitude
    let threat: TrafficTarget['threat'] = 'none';
    if (Math.abs(altitude) < 1000) {
      if (distance < range * 0.15) threat = 'resolution';
      else if (distance < range * 0.25) threat = 'traffic';
      else if (distance < range * 0.4) threat = 'proximate';
    }

    targets.push({
      id: `T${i + 1}`,
      callsign: callsigns[i % callsigns.length],
      angle,
      distance,
      altitude: altitude / 100, // in hundreds
      verticalSpeed,
      threat,
    });
  }

  return targets;
}

/**
 * Generate deterministic terrain patches
 */
export function generateTerrain(
  aircraftPos: AircraftPosition,
  range: number,
  resolution: number = 20,
  seed: number = 98765
): TerrainPatch[] {
  const rng = mulberry32(seed);
  const patches: TerrainPatch[] = [];
  const numPatches = resolution;

  // Generate terrain with Perlin-like clustering
  const clusters = 3 + Math.floor(rng() * 3); // 3-5 clusters
  const clusterCenters: { angle: number; distance: number; elevation: number }[] = [];

  for (let i = 0; i < clusters; i++) {
    clusterCenters.push({
      angle: rng() * 360,
      distance: (rng() * 0.6 + 0.2) * range,
      elevation: (rng() - 0.3) * 3000, // -900 to +2100 ft
    });
  }

  for (let i = 0; i < numPatches; i++) {
    const angle = rng() * 360;
    const distance = (rng() * 0.8 + 0.1) * range;

    // Find nearest cluster and interpolate elevation
    let minDist = Infinity;
    let elevation = 0;
    
    clusterCenters.forEach(cluster => {
      const angleDiff = Math.min(
        Math.abs(cluster.angle - angle),
        360 - Math.abs(cluster.angle - angle)
      );
      const dist = Math.sqrt(
        Math.pow(angleDiff * distance / 360, 2) +
        Math.pow(cluster.distance - distance, 2)
      );
      
      if (dist < minDist) {
        minDist = dist;
        elevation = cluster.elevation * Math.exp(-dist / (range * 0.3));
      }
    });

    // Relative to aircraft altitude
    const relativeElevation = elevation - aircraftPos.altitude;

    patches.push({
      angle,
      distance,
      elevation: relativeElevation,
      size: 8 + rng() * 12, // 8-20 degrees
    });
  }

  return patches;
}

/**
 * Calculate ETA for waypoint
 */
export function calculateETA(distance: number, groundSpeed: number): string {
  if (groundSpeed === 0) return '--:--';
  const hours = distance / groundSpeed;
  const totalMinutes = Math.round(hours * 60);
  const mins = totalMinutes % 60;
  const hrs = Math.floor(totalMinutes / 60);
  
  return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
}

/**
 * Calculate fuel estimate for waypoint
 */
export function calculateFuelEstimate(distance: number, fuelFlow: number): number {
  // Simple estimation: distance * fuel flow rate
  return Math.round((distance / 60) * (fuelFlow / 60));
}
