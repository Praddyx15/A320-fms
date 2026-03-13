// Mock data generator for MCDU pages with deterministic seeding

class SeededRandom {
  private seed: number;

  constructor(seed: number = 12345) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  range(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
}

const rng = new SeededRandom();

export const generateMockWind = (altitude: number) => ({
  altitude,
  direction: rng.range(180, 360),
  speed: rng.range(20, 150),
  temp: -56 + rng.range(-10, 10)
});

export const generateMockDistance = (from: string, to: string) => 
  rng.range(50, 2500);

export const generateMockBearing = () => 
  `${String(rng.range(0, 359)).padStart(3, '0')}°`;

export const generateMockTime = (distance: number) => {
  const hours = Math.floor(distance / 450);
  const minutes = Math.floor((distance % 450) / 7.5);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

export const generateMockFuel = (distance: number) => 
  Math.floor(distance * 2.3);

export const generateMockRunways = (icao: string) => [
  { name: '09L', length: rng.range(2500, 4000), ils: '109.50' },
  { name: '27R', length: rng.range(2500, 4000), ils: '111.30' }
];

export const generateMockSIDs = () => [
  'DEEZZ1A',
  'PARQR2B', 
  'LUCOS3C'
];

export const generateMockSTARs = () => [
  'BIGGIN1A',
  'BOGNA1B',
  'WILLO2C'
];

export const generateMockMETAR = (icao: string) => 
  `${icao} ${String(rng.range(10, 28)).padStart(2, '0')}1200Z ${String(rng.range(180, 360)).padStart(3, '0')}${String(rng.range(5, 25)).padStart(2, '0')}KT 9999 FEW040 ${String(rng.range(15, 30)).padStart(2, '0')}/${String(rng.range(5, 15)).padStart(2, '0')} Q${rng.range(1010, 1025)}`;

export const generateMockTAF = (icao: string) =>
  `TAF ${icao} ${String(rng.range(10, 28)).padStart(2, '0')}1200Z ${String(rng.range(10, 28)).padStart(2, '0')}1218 ${String(rng.range(180, 360)).padStart(3, '0')}${String(rng.range(10, 20)).padStart(2, '0')}KT 9999 SCT030`;

export const generateMockPosition = () => ({
  lat: `N${String(rng.range(30, 60)).padStart(2, '0')}°${String(rng.range(0, 59)).padStart(2, '0')}.${rng.range(0, 9)}'`,
  lon: `W${String(rng.range(0, 180)).padStart(3, '0')}°${String(rng.range(0, 59)).padStart(2, '0')}.${rng.range(0, 9)}'`
});

export const generateMockRoutes = () => [
  { id: 'NAT-A', from: 'KJFK', to: 'EGLL', distance: 3459, time: '07:41' },
  { id: 'NAT-B', from: 'KJFK', to: 'EGLL', distance: 3501, time: '07:47' },
  { id: 'DIRECT', from: 'KJFK', to: 'EGLL', distance: 3440, time: '07:38' }
];
