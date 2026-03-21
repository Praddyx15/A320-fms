/**
 * Demo Scenarios for Investor Presentation
 * Realistic A320neo flight scenarios with pre-configured states
 */

export interface DemoScenario {
    id: string;
    name: string;
    description: string;
    category: 'departure' | 'cruise' | 'approach' | 'emergency' | 'training';
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    duration: number; // minutes
    highlights: string[];
    initialState: {
        // Flight Data
        altitude: number;
        speed: number;
        heading: number;
        verticalSpeed: number;

        // Position
        latitude: number;
        longitude: number;

        // Flight Plan
        departure: string;
        destination: string;
        route: string[];

        // Aircraft State
        flightPhase: 'preflight' | 'taxi' | 'takeoff' | 'climb' | 'cruise' | 'descent' | 'approach' | 'landing';
        autopilotMode: 'off' | 'managed' | 'selected';

        // Systems
        engines: {
            n1: number;
            n2: number;
            egt: number;
            fuelFlow: number;
        }[];

        fuel: number;
        weight: number;

        // Weather
        weather: {
            wind: { speed: number; direction: number };
            visibility: number;
            ceiling: number;
            temperature: number;
        };
    };
}

export const DEMO_SCENARIOS: DemoScenario[] = [
    {
        id: 'demo-1-departure',
        name: '🛫 Paris CDG Departure',
        description: 'Complete departure sequence from Paris Charles de Gaulle to London Heathrow. Experience taxi, takeoff, and initial climb with full ATC integration.',
        category: 'departure',
        difficulty: 'beginner',
        duration: 15,
        highlights: [
            'Realistic taxi procedures',
            'V-speed callouts',
            'Automated takeoff sequence',
            'SID (Standard Instrument Departure)',
            'Autopilot engagement at 100ft',
        ],
        initialState: {
            altitude: 392, // CDG elevation
            speed: 0,
            heading: 270,
            verticalSpeed: 0,
            latitude: 49.0097,
            longitude: 2.5479,
            departure: 'LFPG', // Paris CDG
            destination: 'EGLL', // London Heathrow
            route: ['LFPG', 'MOPAR', 'BIBAX', 'HARDY', 'EGLL'],
            flightPhase: 'preflight',
            autopilotMode: 'off',
            engines: [
                { n1: 0, n2: 0, egt: 15, fuelFlow: 0 },
                { n1: 0, n2: 0, egt: 15, fuelFlow: 0 },
            ],
            fuel: 18500, // kg
            weight: 73500, // kg
            weather: {
                wind: { speed: 12, direction: 280 },
                visibility: 10000,
                ceiling: 2500,
                temperature: 18,
            },
        },
    },

    {
        id: 'demo-2-cruise',
        name: '✈️ Transatlantic Cruise',
        description: 'Mid-flight over the Atlantic. Demonstrate autopilot, flight management, and long-range navigation capabilities.',
        category: 'cruise',
        difficulty: 'beginner',
        duration: 10,
        highlights: [
            'Oceanic navigation',
            'Fuel management',
            'ETOPS procedures',
            'Weather radar',
            'Cruise optimization',
        ],
        initialState: {
            altitude: 37000,
            speed: 485, // Mach 0.78
            heading: 90,
            verticalSpeed: 0,
            latitude: 51.5,
            longitude: -30.0,
            departure: 'KJFK', // New York JFK
            destination: 'EGLL', // London Heathrow
            route: ['KJFK', 'OYSTR', '50N', '51N', 'RATSU', 'EGLL'],
            flightPhase: 'cruise',
            autopilotMode: 'managed',
            engines: [
                { n1: 85, n2: 92, egt: 580, fuelFlow: 1850 },
                { n1: 85, n2: 92, egt: 582, fuelFlow: 1850 },
            ],
            fuel: 12500,
            weight: 68000,
            weather: {
                wind: { speed: 85, direction: 270 }, // Jetstream
                visibility: 10000,
                ceiling: 0, // Above clouds
                temperature: -56,
            },
        },
    },

    {
        id: 'demo-3-approach',
        name: '🛬 ILS Approach to Heathrow',
        description: 'Precision ILS approach to London Heathrow runway 27L. Experience autoland capabilities and go-around procedures.',
        category: 'approach',
        difficulty: 'intermediate',
        duration: 12,
        highlights: [
            'ILS CAT III autoland',
            'Approach briefing',
            'Landing checklist',
            'Flap configuration',
            'Automatic landing',
        ],
        initialState: {
            altitude: 3000,
            speed: 220,
            heading: 270,
            verticalSpeed: -700,
            latitude: 51.47,
            longitude: -0.8,
            departure: 'LFPG',
            destination: 'EGLL',
            route: ['LFPG', 'BIBAX', 'HARDY', 'BIG', 'EGLL'],
            flightPhase: 'approach',
            autopilotMode: 'managed',
            engines: [
                { n1: 45, n2: 78, egt: 480, fuelFlow: 950 },
                { n1: 45, n2: 78, egt: 482, fuelFlow: 950 },
            ],
            fuel: 4500,
            weight: 62000,
            weather: {
                wind: { speed: 18, direction: 250 },
                visibility: 800, // Low visibility
                ceiling: 200,
                temperature: 12,
            },
        },
    },

    {
        id: 'demo-4-emergency',
        name: '⚠️ Engine Failure After Takeoff',
        description: 'Critical emergency scenario: Engine failure at V1. Demonstrate emergency procedures, single-engine operations, and emergency landing.',
        category: 'emergency',
        difficulty: 'advanced',
        duration: 20,
        highlights: [
            'V1 decision point',
            'Engine failure recognition',
            'Emergency checklist',
            'Single-engine climb',
            'Emergency landing procedures',
        ],
        initialState: {
            altitude: 1500,
            speed: 165,
            heading: 90,
            verticalSpeed: 1200,
            latitude: 49.02,
            longitude: 2.58,
            departure: 'LFPG',
            destination: 'LFPG', // Return to origin
            route: ['LFPG', 'MOPAR', 'LFPG'],
            flightPhase: 'climb',
            autopilotMode: 'off',
            engines: [
                { n1: 0, n2: 15, egt: 250, fuelFlow: 0 }, // Failed engine
                { n1: 95, n2: 98, egt: 720, fuelFlow: 3200 },
            ],
            fuel: 18000,
            weight: 73000,
            weather: {
                wind: { speed: 15, direction: 280 },
                visibility: 10000,
                ceiling: 3000,
                temperature: 18,
            },
        },
    },

    {
        id: 'demo-5-training',
        name: '📚 Complete Flight Training',
        description: 'Full flight from cold and dark to shutdown. Perfect for demonstrating all systems and procedures to investors.',
        category: 'training',
        difficulty: 'intermediate',
        duration: 45,
        highlights: [
            'Cold and dark startup',
            'Complete preflight',
            'Full flight cycle',
            'All systems demonstration',
            'Professional procedures',
        ],
        initialState: {
            altitude: 392,
            speed: 0,
            heading: 270,
            verticalSpeed: 0,
            latitude: 49.0097,
            longitude: 2.5479,
            departure: 'LFPG',
            destination: 'EGLL',
            route: ['LFPG', 'MOPAR', 'BIBAX', 'HARDY', 'EGLL'],
            flightPhase: 'preflight',
            autopilotMode: 'off',
            engines: [
                { n1: 0, n2: 0, egt: 15, fuelFlow: 0 },
                { n1: 0, n2: 0, egt: 15, fuelFlow: 0 },
            ],
            fuel: 18500,
            weight: 73500,
            weather: {
                wind: { speed: 12, direction: 280 },
                visibility: 10000,
                ceiling: 2500,
                temperature: 18,
            },
        },
    },

    {
        id: 'demo-6-showcase',
        name: '🌟 Investor Showcase Flight',
        description: 'Optimized 10-minute demo showcasing all key features: displays, controls, autopilot, and systems. Perfect for quick presentations.',
        category: 'training',
        difficulty: 'beginner',
        duration: 10,
        highlights: [
            'All displays active',
            'Full control demonstration',
            'Autopilot features',
            'System monitoring',
            'Professional cockpit',
        ],
        initialState: {
            altitude: 25000,
            speed: 420,
            heading: 180,
            verticalSpeed: 0,
            latitude: 48.8566,
            longitude: 2.3522,
            departure: 'LFPG',
            destination: 'EGLL',
            route: ['LFPG', 'MOPAR', 'BIBAX', 'HARDY', 'EGLL'],
            flightPhase: 'cruise',
            autopilotMode: 'managed',
            engines: [
                { n1: 82, n2: 90, egt: 560, fuelFlow: 1950 },
                { n1: 82, n2: 90, egt: 562, fuelFlow: 1950 },
            ],
            fuel: 15000,
            weight: 70000,
            weather: {
                wind: { speed: 45, direction: 270 },
                visibility: 10000,
                ceiling: 0,
                temperature: -40,
            },
        },
    },
];

// Helper function to load a scenario
export const loadDemoScenario = (scenarioId: string) => {
    const scenario = DEMO_SCENARIOS.find(s => s.id === scenarioId);
    if (!scenario) {
        console.error('Scenario not found:', scenarioId);
        return null;
    }
    return scenario;
};

// Get scenarios by category
export const getScenariosByCategory = (category: DemoScenario['category']) => {
    return DEMO_SCENARIOS.filter(s => s.category === category);
};

// Get scenarios by difficulty
export const getScenariosByDifficulty = (difficulty: DemoScenario['difficulty']) => {
    return DEMO_SCENARIOS.filter(s => s.difficulty === difficulty);
};
