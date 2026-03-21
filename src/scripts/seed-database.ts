import { supabase } from '../lib/supabase'

/**
 * Seed database with sample data
 * Run with: npx tsx src/scripts/seed-database.ts
 */

const sampleUsers = [
    {
        id: '00000000-0000-0000-0000-000000000001',
        email: 'demo@fmstrainer.com',
        full_name: 'Demo Student',
        role: 'student' as const,
        license_number: 'PPL-12345',
        total_flight_hours: 45,
    },
    {
        id: '00000000-0000-0000-0000-000000000002',
        email: 'instructor@fmstrainer.com',
        full_name: 'John Instructor',
        role: 'instructor' as const,
        license_number: 'CFI-67890',
        total_flight_hours: 2500,
    },
    {
        id: '00000000-0000-0000-0000-000000000003',
        email: 'admin@fmstrainer.com',
        full_name: 'Admin User',
        role: 'admin' as const,
        total_flight_hours: 5000,
    },
]

const sampleAircraft = [
    {
        aircraft_type: 'A320',
        display_name: 'Airbus A320neo',
        manufacturer: 'Airbus',
        mcdu_config: {
            version: '3.1',
            features: ['VNAV', 'LNAV', 'PERF', 'INIT'],
        },
        pfd_config: {
            speed_tape: true,
            altitude_tape: true,
            vsi: true,
        },
        performance_limits: {
            max_altitude: 39000,
            max_speed: 350,
            vmo: 350,
            mmo: 0.82,
        },
    },
    {
        aircraft_type: 'B737',
        display_name: 'Boeing 737-800',
        manufacturer: 'Boeing',
        mcdu_config: {
            version: '2.5',
            features: ['VNAV', 'LNAV', 'PERF'],
        },
        pfd_config: {
            speed_tape: true,
            altitude_tape: true,
            vsi: true,
        },
        performance_limits: {
            max_altitude: 41000,
            max_speed: 340,
            vmo: 340,
            mmo: 0.82,
        },
    },
    {
        aircraft_type: 'CJ4',
        display_name: 'Cessna Citation CJ4',
        manufacturer: 'Cessna',
        mcdu_config: {
            version: '1.0',
            features: ['VNAV', 'LNAV'],
        },
        pfd_config: {
            speed_tape: true,
            altitude_tape: true,
            vsi: true,
        },
        performance_limits: {
            max_altitude: 45000,
            max_speed: 451,
            vmo: 270,
            mmo: 0.77,
        },
    },
]

const sampleScenarios = [
    {
        name: 'First Flight - KSEA to KPDX',
        description: 'Beginner flight plan exercise from Seattle to Portland',
        aircraft_type: 'A320',
        difficulty_level: 'beginner' as const,
        category: 'navigation' as const,
        initial_conditions: {
            position: { lat: 47.449, lon: -122.309 },
            altitude: 0,
            fuel: 12000,
        },
        objectives: [
            'Create flight plan',
            'Enter into FMS',
            'Review performance data',
        ],
        success_criteria: {
            min_score: 70,
            required_actions: ['flight_plan_complete', 'fms_programmed'],
        },
        time_limit_minutes: 30,
        is_published: true,
        tags: ['beginner', 'navigation', 'flight-planning'],
    },
    {
        name: 'Engine Failure After Takeoff',
        description: 'Handle single engine failure during climb',
        aircraft_type: 'B737',
        difficulty_level: 'advanced' as const,
        category: 'emergency' as const,
        initial_conditions: {
            position: { lat: 33.9425, lon: -118.408 },
            altitude: 2000,
            fuel: 15000,
            engine_1_failed: true,
        },
        objectives: [
            'Maintain aircraft control',
            'Follow emergency checklist',
            'Return to airport',
        ],
        success_criteria: {
            min_score: 80,
            required_actions: ['checklist_complete', 'safe_landing'],
        },
        time_limit_minutes: 20,
        is_published: true,
        tags: ['emergency', 'engine-failure', 'advanced'],
    },
]

const sampleAchievements = [
    {
        code: 'FIRST_FLIGHT',
        name: 'First Flight',
        description: 'Complete your first training session',
        category: 'Getting Started',
        criteria: { required_sessions: 1 },
        points: 10,
    },
    {
        code: 'SESSIONS_10',
        name: 'Regular Flyer',
        description: 'Complete 10 training sessions',
        category: 'Progress',
        criteria: { required_sessions: 10 },
        points: 50,
    },
    {
        code: 'FIRST_FLIGHT_PLAN',
        name: 'Flight Planner',
        description: 'Create your first flight plan',
        category: 'Navigation',
        criteria: { required_flight_plans: 1 },
        points: 20,
    },
    {
        code: 'PERFECT_SCORE',
        name: 'Perfect Flight',
        description: 'Achieve 100% score on a session',
        category: 'Excellence',
        criteria: { required_score: 100 },
        points: 100,
    },
]

const sampleNavData = [
    {
        ident: 'KSEA',
        type: 'airport' as const,
        latitude: 47.449,
        longitude: -122.309,
        elevation: 433,
        metadata: {
            runways: ['16L/34R', '16C/34C', '16R/34L'],
            icao: 'KSEA',
            iata: 'SEA',
            name: 'Seattle-Tacoma International',
        },
    },
    {
        ident: 'KPDX',
        type: 'airport' as const,
        latitude: 45.5887,
        longitude: -122.5975,
        elevation: 30,
        metadata: {
            runways: ['10L/28R', '10R/28L', '03/21'],
            icao: 'KPDX',
            iata: 'PDX',
            name: 'Portland International',
        },
    },
    {
        ident: 'SEA',
        type: 'vor' as const,
        latitude: 47.4261,
        longitude: -122.3083,
        frequency: '116.80',
        elevation: 379,
    },
]

async function seedDatabase() {
    console.log('🌱 Starting database seeding...')

    try {
        // Seed aircraft configurations
        console.log('Adding aircraft configurations...')
        const { error: aircraftError } = await supabase
            .from('aircraft_configurations')
            .upsert(sampleAircraft, { onConflict: 'aircraft_type' })

        if (aircraftError) {
            console.error('Error seeding aircraft:', aircraftError)
        } else {
            console.log(`✅ Added ${sampleAircraft.length} aircraft`)
        }

        // NOTE: Users must be created through Supabase Auth first
        // This script assumes they already exist
        console.log('⚠️  Note: Users must be created via Supabase Auth')
        console.log('   Use the signup form or Supabase dashboard')

        // Seed scenarios
        console.log('Adding scenarios...')
        const { error: scenariosError } = await supabase
            .from('scenarios')
            .insert(sampleScenarios)

        if (scenariosError) {
            console.error('Error seeding scenarios:', scenariosError)
        } else {
            console.log(`✅ Added ${sampleScenarios.length} scenarios`)
        }

        // Seed achievements
        console.log('Adding achievements...')
        const { error: achievementsError } = await supabase
            .from('achievements')
            .upsert(sampleAchievements, { onConflict: 'code' })

        if (achievementsError) {
            console.error('Error seeding achievements:', achievementsError)
        } else {
            console.log(`✅ Added ${sampleAchievements.length} achievements`)
        }

        // Seed navigation database
        console.log('Adding navigation data...')
        const { error: navError } = await supabase
            .from('navigation_database')
            .upsert(sampleNavData, { onConflict: 'ident' })

        if (navError) {
            console.error('Error seeding nav data:', navError)
        } else {
            console.log(`✅ Added ${sampleNavData.length} navigation points`)
        }

        console.log('🎉 Database seeding complete!')
    } catch (error) {
        console.error('Fatal error during seeding:', error)
        process.exit(1)
    }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
    seedDatabase()
}

export { seedDatabase }
