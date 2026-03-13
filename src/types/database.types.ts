// FMS Trainer Dashboard - Complete Database Types
// Version 2.0 - Comprehensive Schema with Navigation, Weather, Checklists, and Training Progress
// Generated: 2026-01-13
// To regenerate: npx supabase gen types typescript --project-id PROJECT_ID > src/types/database.types.ts

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

// ============================================================================
// ENUMS
// ============================================================================

export type UserRole = 'pilot' | 'instructor' | 'admin' | 'student'
export type SessionType = 'preflight' | 'flight_plan' | 'performance' | 'emergency'
export type CompletionStatus = 'completed' | 'in_progress' | 'abandoned'
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert'
export type ScenarioCategory = 'navigation' | 'performance' | 'emergency' | 'systems'
export type NavaidType = 'airport' | 'waypoint' | 'vor' | 'ndb' | 'fix' | 'dme' | 'ils'
export type ApproachType = 'ILS' | 'RNAV' | 'VOR' | 'NDB' | 'VISUAL' | 'RNP' | 'LOC'
export type ApproachCategory = 'CAT_I' | 'CAT_II' | 'CAT_IIIA' | 'CAT_IIIB' | 'CAT_IIIC'
export type AirwayType = 'jet' | 'victor' | 'rnav' | 'lowAlt' | 'highAlt'
export type WeatherReportType = 'METAR' | 'SPECI' | 'TAF'
export type FlightPhase = 'preflight' | 'engine_start' | 'taxi' | 'takeoff' | 'climb' | 'cruise' | 'descent' | 'approach' | 'landing' | 'shutdown' | 'emergency'
export type TutorialAction = 'click' | 'input' | 'observe' | 'wait'

// ============================================================================
// DATABASE INTERFACE
// ============================================================================

export interface Database {
    public: {
        Tables: {
            // ==================================================================
            // USER MANAGEMENT
            // ==================================================================
            users: {
                Row: {
                    id: string
                    email: string
                    full_name: string | null
                    role: UserRole
                    avatar_url: string | null
                    created_at: string
                    updated_at: string
                    is_active: boolean
                    license_number: string | null
                    certifications: Json
                    total_flight_hours: number
                }
                Insert: {
                    id?: string
                    email: string
                    full_name?: string | null
                    role: UserRole
                    avatar_url?: string | null
                    created_at?: string
                    updated_at?: string
                    is_active?: boolean
                    license_number?: string | null
                    certifications?: Json
                    total_flight_hours?: number
                }
                Update: {
                    id?: string
                    email?: string
                    full_name?: string | null
                    role?: UserRole
                    avatar_url?: string | null
                    created_at?: string
                    updated_at?: string
                    is_active?: boolean
                    license_number?: string | null
                    certifications?: Json
                    total_flight_hours?: number
                }
            }

            // ==================================================================
            // AIRCRAFT CONFIGURATION
            // ==================================================================
            aircraft_configurations: {
                Row: {
                    id: string
                    aircraft_type: string
                    display_name: string
                    manufacturer: string | null
                    mcdu_config: Json
                    pfd_config: Json
                    performance_limits: Json
                    fuel_config: Json | null
                    vnav_config: Json | null
                    is_available: boolean
                    thumbnail_url: string | null
                    documentation_url: string | null
                    // NEW FIELDS
                    v_speed_tables: Json | null  // V1/VR/V2 by weight/flap config
                    performance_tables: Json | null  // climb/cruise/descent data
                    engine_limits: Json | null  // N1/EGT limits per phase
                    checklist_version: string | null
                }
                Insert: {
                    id?: string
                    aircraft_type: string
                    display_name: string
                    manufacturer?: string | null
                    mcdu_config: Json
                    pfd_config: Json
                    performance_limits: Json
                    fuel_config?: Json | null
                    vnav_config?: Json | null
                    is_available?: boolean
                    thumbnail_url?: string | null
                    documentation_url?: string | null
                    v_speed_tables?: Json | null
                    performance_tables?: Json | null
                    engine_limits?: Json | null
                    checklist_version?: string | null
                }
                Update: {
                    id?: string
                    aircraft_type?: string
                    display_name?: string
                    manufacturer?: string | null
                    mcdu_config?: Json
                    pfd_config?: Json
                    performance_limits?: Json
                    fuel_config?: Json | null
                    vnav_config?: Json | null
                    is_available?: boolean
                    thumbnail_url?: string | null
                    documentation_url?: string | null
                    v_speed_tables?: Json | null
                    performance_tables?: Json | null
                    engine_limits?: Json | null
                    checklist_version?: string | null
                }
            }

            // ==================================================================
            // NAVIGATION DATA - AIRPORTS
            // ==================================================================
            airports: {
                Row: {
                    id: string
                    icao_code: string
                    iata_code: string | null
                    name: string
                    city: string | null
                    country: string
                    latitude: number
                    longitude: number
                    elevation_ft: number
                    transition_altitude: number
                    transition_level: string | null
                    timezone: string | null
                    magnetic_variation: number | null
                    is_active: boolean
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    icao_code: string
                    iata_code?: string | null
                    name: string
                    city?: string | null
                    country: string
                    latitude: number
                    longitude: number
                    elevation_ft: number
                    transition_altitude?: number
                    transition_level?: string | null
                    timezone?: string | null
                    magnetic_variation?: number | null
                    is_active?: boolean
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    icao_code?: string
                    iata_code?: string | null
                    name?: string
                    city?: string | null
                    country?: string
                    latitude?: number
                    longitude?: number
                    elevation_ft?: number
                    transition_altitude?: number
                    transition_level?: string | null
                    timezone?: string | null
                    magnetic_variation?: number | null
                    is_active?: boolean
                    created_at?: string
                    updated_at?: string
                }
            }

            // ==================================================================
            // NAVIGATION DATA - RUNWAYS
            // ==================================================================
            runways: {
                Row: {
                    id: string
                    airport_id: string
                    designator: string  // e.g., "09L", "27R"
                    heading_true: number
                    heading_magnetic: number
                    length_ft: number
                    width_ft: number
                    surface: string
                    ils_frequency: string | null
                    ils_course: number | null
                    ils_category: ApproachCategory | null
                    threshold_elevation: number | null
                    tdz_elevation: number | null
                    displaced_threshold_ft: number | null
                    is_active: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    airport_id: string
                    designator: string
                    heading_true: number
                    heading_magnetic: number
                    length_ft: number
                    width_ft?: number
                    surface?: string
                    ils_frequency?: string | null
                    ils_course?: number | null
                    ils_category?: ApproachCategory | null
                    threshold_elevation?: number | null
                    tdz_elevation?: number | null
                    displaced_threshold_ft?: number | null
                    is_active?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    airport_id?: string
                    designator?: string
                    heading_true?: number
                    heading_magnetic?: number
                    length_ft?: number
                    width_ft?: number
                    surface?: string
                    ils_frequency?: string | null
                    ils_course?: number | null
                    ils_category?: ApproachCategory | null
                    threshold_elevation?: number | null
                    tdz_elevation?: number | null
                    displaced_threshold_ft?: number | null
                    is_active?: boolean
                    created_at?: string
                }
            }

            // ==================================================================
            // NAVIGATION DATA - SIDs (Standard Instrument Departures)
            // ==================================================================
            sids: {
                Row: {
                    id: string
                    airport_id: string
                    name: string  // e.g., "DEEZZ1A"
                    runway_designators: string[]  // applicable runways
                    waypoints: Json  // ordered list of fixes with constraints
                    transition_name: string | null
                    altitude_constraints: Json | null
                    speed_constraints: Json | null
                    description: string | null
                    is_active: boolean
                    effective_date: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    airport_id: string
                    name: string
                    runway_designators: string[]
                    waypoints: Json
                    transition_name?: string | null
                    altitude_constraints?: Json | null
                    speed_constraints?: Json | null
                    description?: string | null
                    is_active?: boolean
                    effective_date?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    airport_id?: string
                    name?: string
                    runway_designators?: string[]
                    waypoints?: Json
                    transition_name?: string | null
                    altitude_constraints?: Json | null
                    speed_constraints?: Json | null
                    description?: string | null
                    is_active?: boolean
                    effective_date?: string | null
                    created_at?: string
                }
            }

            // ==================================================================
            // NAVIGATION DATA - STARs (Standard Terminal Arrivals)
            // ==================================================================
            stars: {
                Row: {
                    id: string
                    airport_id: string
                    name: string  // e.g., "BIGGIN1A"
                    runway_designators: string[]
                    waypoints: Json
                    transition_name: string | null
                    altitude_constraints: Json | null
                    speed_constraints: Json | null
                    description: string | null
                    is_active: boolean
                    effective_date: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    airport_id: string
                    name: string
                    runway_designators: string[]
                    waypoints: Json
                    transition_name?: string | null
                    altitude_constraints?: Json | null
                    speed_constraints?: Json | null
                    description?: string | null
                    is_active?: boolean
                    effective_date?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    airport_id?: string
                    name?: string
                    runway_designators?: string[]
                    waypoints?: Json
                    transition_name?: string | null
                    altitude_constraints?: Json | null
                    speed_constraints?: Json | null
                    description?: string | null
                    is_active?: boolean
                    effective_date?: string | null
                    created_at?: string
                }
            }

            // ==================================================================
            // NAVIGATION DATA - APPROACHES
            // ==================================================================
            approaches: {
                Row: {
                    id: string
                    airport_id: string
                    runway_id: string
                    type: ApproachType
                    name: string  // e.g., "ILS 27L", "RNAV (GPS) Z RWY 4R"
                    category: ApproachCategory | null
                    decision_altitude: number | null  // DA/DH in feet
                    minimum_visibility: number | null  // RVR in meters
                    waypoints: Json  // approach fixes
                    missed_approach: Json | null  // missed approach procedure
                    final_approach_course: number
                    glideslope_angle: number | null
                    tcas_ria: boolean  // TCAS Resolution Advisory compatible
                    is_active: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    airport_id: string
                    runway_id: string
                    type: ApproachType
                    name: string
                    category?: ApproachCategory | null
                    decision_altitude?: number | null
                    minimum_visibility?: number | null
                    waypoints: Json
                    missed_approach?: Json | null
                    final_approach_course: number
                    glideslope_angle?: number | null
                    tcas_ria?: boolean
                    is_active?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    airport_id?: string
                    runway_id?: string
                    type?: ApproachType
                    name?: string
                    category?: ApproachCategory | null
                    decision_altitude?: number | null
                    minimum_visibility?: number | null
                    waypoints?: Json
                    missed_approach?: Json | null
                    final_approach_course?: number
                    glideslope_angle?: number | null
                    tcas_ria?: boolean
                    is_active?: boolean
                    created_at?: string
                }
            }

            // ==================================================================
            // NAVIGATION DATA - AIRWAYS
            // ==================================================================
            airways: {
                Row: {
                    id: string
                    designator: string  // e.g., "J584", "V23"
                    type: AirwayType
                    fixes: Json  // ordered waypoint identifiers
                    min_altitude: number | null
                    max_altitude: number | null
                    direction: 'one_way' | 'bi_directional'
                    mea: number | null  // Minimum Enroute Altitude
                    moca: number | null  // Minimum Obstruction Clearance Altitude
                    is_active: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    designator: string
                    type: AirwayType
                    fixes: Json
                    min_altitude?: number | null
                    max_altitude?: number | null
                    direction?: 'one_way' | 'bi_directional'
                    mea?: number | null
                    moca?: number | null
                    is_active?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    designator?: string
                    type?: AirwayType
                    fixes?: Json
                    min_altitude?: number | null
                    max_altitude?: number | null
                    direction?: 'one_way' | 'bi_directional'
                    mea?: number | null
                    moca?: number | null
                    is_active?: boolean
                    created_at?: string
                }
            }

            // ==================================================================
            // NAVIGATION DATA - NAVAIDS (Enhanced)
            // ==================================================================
            navigation_database: {
                Row: {
                    id: string
                    ident: string
                    type: NavaidType
                    latitude: number
                    longitude: number
                    region: string | null
                    frequency: string | null
                    elevation: number | null
                    magnetic_variation: number | null
                    metadata: Json | null
                    // NEW FIELDS
                    runway_id: string | null  // for ILS navaids
                    range_nm: number | null  // DME range
                    navaid_class: string | null  // VOR class: H, L, T
                    morse_code: string | null
                    is_active: boolean
                }
                Insert: {
                    id?: string
                    ident: string
                    type: NavaidType
                    latitude: number
                    longitude: number
                    region?: string | null
                    frequency?: string | null
                    elevation?: number | null
                    magnetic_variation?: number | null
                    metadata?: Json | null
                    runway_id?: string | null
                    range_nm?: number | null
                    navaid_class?: string | null
                    morse_code?: string | null
                    is_active?: boolean
                }
                Update: {
                    id?: string
                    ident?: string
                    type?: NavaidType
                    latitude?: number
                    longitude?: number
                    region?: string | null
                    frequency?: string | null
                    elevation?: number | null
                    magnetic_variation?: number | null
                    metadata?: Json | null
                    runway_id?: string | null
                    range_nm?: number | null
                    navaid_class?: string | null
                    morse_code?: string | null
                    is_active?: boolean
                }
            }

            // ==================================================================
            // COMPANY ROUTES
            // ==================================================================
            company_routes: {
                Row: {
                    id: string
                    route_name: string  // e.g., "JFKLAX1"
                    departure_airport_id: string
                    arrival_airport_id: string
                    waypoints: Json
                    typical_altitude: number | null
                    typical_cost_index: number | null
                    distance_nm: number | null
                    estimated_time_minutes: number | null
                    created_by: string | null
                    is_public: boolean
                    usage_count: number
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    route_name: string
                    departure_airport_id: string
                    arrival_airport_id: string
                    waypoints: Json
                    typical_altitude?: number | null
                    typical_cost_index?: number | null
                    distance_nm?: number | null
                    estimated_time_minutes?: number | null
                    created_by?: string | null
                    is_public?: boolean
                    usage_count?: number
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    route_name?: string
                    departure_airport_id?: string
                    arrival_airport_id?: string
                    waypoints?: Json
                    typical_altitude?: number | null
                    typical_cost_index?: number | null
                    distance_nm?: number | null
                    estimated_time_minutes?: number | null
                    created_by?: string | null
                    is_public?: boolean
                    usage_count?: number
                    created_at?: string
                    updated_at?: string
                }
            }

            // ==================================================================
            // WEATHER DATA
            // ==================================================================
            weather_reports: {
                Row: {
                    id: string
                    airport_id: string
                    report_type: WeatherReportType
                    raw_text: string
                    observation_time: string
                    wind_direction: number | null
                    wind_speed: number | null
                    wind_gust: number | null
                    visibility_meters: number | null
                    clouds: Json | null  // array of cloud layers
                    temperature: number | null
                    dewpoint: number | null
                    altimeter_hpa: number | null
                    altimeter_inhg: number | null
                    conditions: string[] | null  // weather phenomena
                    flight_category: string | null  // VFR, MVFR, IFR, LIFR
                    valid_from: string | null
                    valid_to: string | null
                    fetched_at: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    airport_id: string
                    report_type: WeatherReportType
                    raw_text: string
                    observation_time: string
                    wind_direction?: number | null
                    wind_speed?: number | null
                    wind_gust?: number | null
                    visibility_meters?: number | null
                    clouds?: Json | null
                    temperature?: number | null
                    dewpoint?: number | null
                    altimeter_hpa?: number | null
                    altimeter_inhg?: number | null
                    conditions?: string[] | null
                    flight_category?: string | null
                    valid_from?: string | null
                    valid_to?: string | null
                    fetched_at?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    airport_id?: string
                    report_type?: WeatherReportType
                    raw_text?: string
                    observation_time?: string
                    wind_direction?: number | null
                    wind_speed?: number | null
                    wind_gust?: number | null
                    visibility_meters?: number | null
                    clouds?: Json | null
                    temperature?: number | null
                    dewpoint?: number | null
                    altimeter_hpa?: number | null
                    altimeter_inhg?: number | null
                    conditions?: string[] | null
                    flight_category?: string | null
                    valid_from?: string | null
                    valid_to?: string | null
                    fetched_at?: string
                    created_at?: string
                }
            }

            winds_aloft: {
                Row: {
                    id: string
                    region: string
                    forecast_time: string
                    altitude_ft: number
                    direction: number
                    speed: number
                    temperature: number | null
                    valid_from: string
                    valid_to: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    region: string
                    forecast_time: string
                    altitude_ft: number
                    direction: number
                    speed: number
                    temperature?: number | null
                    valid_from: string
                    valid_to: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    region?: string
                    forecast_time?: string
                    altitude_ft?: number
                    direction?: number
                    speed?: number
                    temperature?: number | null
                    valid_from?: string
                    valid_to?: string
                    created_at?: string
                }
            }

            // ==================================================================
            // CHECKLISTS
            // ==================================================================
            checklists: {
                Row: {
                    id: string
                    aircraft_type: string
                    phase: FlightPhase
                    title: string  // e.g., "COCKPIT PREPARATION"
                    sequence: number  // ordering within phase
                    is_emergency: boolean
                    is_memory_items: boolean  // memory items vs reference
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    aircraft_type: string
                    phase: FlightPhase
                    title: string
                    sequence: number
                    is_emergency?: boolean
                    is_memory_items?: boolean
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    aircraft_type?: string
                    phase?: FlightPhase
                    title?: string
                    sequence?: number
                    is_emergency?: boolean
                    is_memory_items?: boolean
                    created_at?: string
                    updated_at?: string
                }
            }

            checklist_items: {
                Row: {
                    id: string
                    checklist_id: string
                    sequence: number
                    item_text: string  // e.g., "PARKING BRAKE"
                    response_text: string  // e.g., "ON"
                    is_critical: boolean
                    notes: string | null
                    verification_type: 'visual' | 'action' | 'callout' | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    checklist_id: string
                    sequence: number
                    item_text: string
                    response_text: string
                    is_critical?: boolean
                    notes?: string | null
                    verification_type?: 'visual' | 'action' | 'callout' | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    checklist_id?: string
                    sequence?: number
                    item_text?: string
                    response_text?: string
                    is_critical?: boolean
                    notes?: string | null
                    verification_type?: 'visual' | 'action' | 'callout' | null
                    created_at?: string
                }
            }

            session_checklist_progress: {
                Row: {
                    id: string
                    session_id: string
                    checklist_item_id: string
                    completed: boolean
                    completed_at: string | null
                    time_spent_seconds: number | null
                    skipped: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    session_id: string
                    checklist_item_id: string
                    completed?: boolean
                    completed_at?: string | null
                    time_spent_seconds?: number | null
                    skipped?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    session_id?: string
                    checklist_item_id?: string
                    completed?: boolean
                    completed_at?: string | null
                    time_spent_seconds?: number | null
                    skipped?: boolean
                    created_at?: string
                }
            }

            // ==================================================================
            // TUTORIAL & EXAM PROGRESS
            // ==================================================================
            tutorial_progress: {
                Row: {
                    id: string
                    user_id: string
                    tutorial_id: string  // matches tutorials.ts id
                    current_step: number
                    completed: boolean
                    started_at: string
                    completed_at: string | null
                    score: number | null
                    attempts: number
                    last_attempted_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    tutorial_id: string
                    current_step?: number
                    completed?: boolean
                    started_at?: string
                    completed_at?: string | null
                    score?: number | null
                    attempts?: number
                    last_attempted_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    tutorial_id?: string
                    current_step?: number
                    completed?: boolean
                    started_at?: string
                    completed_at?: string | null
                    score?: number | null
                    attempts?: number
                    last_attempted_at?: string
                }
            }

            exam_results: {
                Row: {
                    id: string
                    user_id: string
                    tutorial_id: string
                    score: number
                    total_steps: number
                    correct_steps: number
                    time_elapsed_seconds: number
                    action_log: Json  // array of ExamAction
                    passed: boolean
                    passing_score: number
                    completed_at: string
                    reviewed_by: string | null
                    review_notes: string | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    tutorial_id: string
                    score: number
                    total_steps: number
                    correct_steps: number
                    time_elapsed_seconds: number
                    action_log: Json
                    passed?: boolean
                    passing_score?: number
                    completed_at?: string
                    reviewed_by?: string | null
                    review_notes?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    tutorial_id?: string
                    score?: number
                    total_steps?: number
                    correct_steps?: number
                    time_elapsed_seconds?: number
                    action_log?: Json
                    passed?: boolean
                    passing_score?: number
                    completed_at?: string
                    reviewed_by?: string | null
                    review_notes?: string | null
                }
            }

            // ==================================================================
            // TRAINING SESSIONS (Existing - Enhanced)
            // ==================================================================
            scenarios: {
                Row: {
                    id: string
                    name: string
                    description: string | null
                    aircraft_type: string
                    difficulty_level: DifficultyLevel
                    category: ScenarioCategory
                    initial_conditions: Json
                    objectives: Json
                    success_criteria: Json | null
                    time_limit_minutes: number | null
                    created_by: string | null
                    is_published: boolean
                    tags: string[] | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    description?: string | null
                    aircraft_type: string
                    difficulty_level: DifficultyLevel
                    category: ScenarioCategory
                    initial_conditions: Json
                    objectives: Json
                    success_criteria?: Json | null
                    time_limit_minutes?: number | null
                    created_by?: string | null
                    is_published?: boolean
                    tags?: string[] | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    description?: string | null
                    aircraft_type?: string
                    difficulty_level?: DifficultyLevel
                    category?: ScenarioCategory
                    initial_conditions?: Json
                    objectives?: Json
                    success_criteria?: Json | null
                    time_limit_minutes?: number | null
                    created_by?: string | null
                    is_published?: boolean
                    tags?: string[] | null
                    created_at?: string
                    updated_at?: string
                }
            }

            training_sessions: {
                Row: {
                    id: string
                    user_id: string
                    aircraft_type: string
                    session_type: SessionType
                    scenario_id: string | null
                    flight_plan_id: string | null
                    start_time: string
                    end_time: string | null
                    duration_minutes: number | null
                    score: number | null
                    completion_status: CompletionStatus
                    mcdu_interactions: Json | null
                    pfd_data: Json | null
                    errors_made: Json | null
                    instructor_notes: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    aircraft_type: string
                    session_type: SessionType
                    scenario_id?: string | null
                    flight_plan_id?: string | null
                    start_time: string
                    end_time?: string | null
                    duration_minutes?: number | null
                    score?: number | null
                    completion_status: CompletionStatus
                    mcdu_interactions?: Json | null
                    pfd_data?: Json | null
                    errors_made?: Json | null
                    instructor_notes?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    aircraft_type?: string
                    session_type?: SessionType
                    scenario_id?: string | null
                    flight_plan_id?: string | null
                    start_time?: string
                    end_time?: string | null
                    duration_minutes?: number | null
                    score?: number | null
                    completion_status?: CompletionStatus
                    mcdu_interactions?: Json | null
                    pfd_data?: Json | null
                    errors_made?: Json | null
                    instructor_notes?: string | null
                    created_at?: string
                }
            }

            flight_plans: {
                Row: {
                    id: string
                    user_id: string
                    aircraft_type: string
                    departure_icao: string
                    arrival_icao: string
                    alternate_icao: string | null
                    route: string
                    waypoints: Json
                    cruise_altitude: number | null
                    cruise_speed: number | null
                    fuel_plan: Json | null
                    performance_data: Json | null
                    weather_briefing: Json | null
                    created_at: string
                    updated_at: string
                    is_template: boolean
                    name: string | null
                    // NEW FIELDS
                    sid_id: string | null
                    star_id: string | null
                    approach_id: string | null
                    company_route_id: string | null
                    cost_index: number | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    aircraft_type: string
                    departure_icao: string
                    arrival_icao: string
                    alternate_icao?: string | null
                    route: string
                    waypoints: Json
                    cruise_altitude?: number | null
                    cruise_speed?: number | null
                    fuel_plan?: Json | null
                    performance_data?: Json | null
                    weather_briefing?: Json | null
                    created_at?: string
                    updated_at?: string
                    is_template?: boolean
                    name?: string | null
                    sid_id?: string | null
                    star_id?: string | null
                    approach_id?: string | null
                    company_route_id?: string | null
                    cost_index?: number | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    aircraft_type?: string
                    departure_icao?: string
                    arrival_icao?: string
                    alternate_icao?: string | null
                    route?: string
                    waypoints?: Json
                    cruise_altitude?: number | null
                    cruise_speed?: number | null
                    fuel_plan?: Json | null
                    performance_data?: Json | null
                    weather_briefing?: Json | null
                    created_at?: string
                    updated_at?: string
                    is_template?: boolean
                    name?: string | null
                    sid_id?: string | null
                    star_id?: string | null
                    approach_id?: string | null
                    company_route_id?: string | null
                    cost_index?: number | null
                }
            }

            performance_metrics: {
                Row: {
                    id: string
                    user_id: string
                    session_id: string | null
                    metric_type: string
                    metric_value: number
                    benchmark_value: number | null
                    deviation: number | null
                    timestamp: string
                    metadata: Json | null
                }
                Insert: {
                    id?: string
                    user_id: string
                    session_id?: string | null
                    metric_type: string
                    metric_value: number
                    benchmark_value?: number | null
                    deviation?: number | null
                    timestamp?: string
                    metadata?: Json | null
                }
                Update: {
                    id?: string
                    user_id?: string
                    session_id?: string | null
                    metric_type?: string
                    metric_value?: number
                    benchmark_value?: number | null
                    deviation?: number | null
                    timestamp?: string
                    metadata?: Json | null
                }
            }

            instructor_assignments: {
                Row: {
                    id: string
                    instructor_id: string
                    student_id: string
                    assigned_at: string
                    status: 'active' | 'completed' | 'suspended'
                    notes: string | null
                }
                Insert: {
                    id?: string
                    instructor_id: string
                    student_id: string
                    assigned_at?: string
                    status?: 'active' | 'completed' | 'suspended'
                    notes?: string | null
                }
                Update: {
                    id?: string
                    instructor_id?: string
                    student_id?: string
                    assigned_at?: string
                    status?: 'active' | 'completed' | 'suspended'
                    notes?: string | null
                }
            }

            session_reviews: {
                Row: {
                    id: string
                    session_id: string
                    instructor_id: string
                    overall_rating: number | null
                    technical_accuracy: number | null
                    procedure_compliance: number | null
                    decision_making: number | null
                    comments: string | null
                    areas_for_improvement: string[] | null
                    strengths: string[] | null
                    next_steps: string | null
                    reviewed_at: string
                }
                Insert: {
                    id?: string
                    session_id: string
                    instructor_id: string
                    overall_rating?: number | null
                    technical_accuracy?: number | null
                    procedure_compliance?: number | null
                    decision_making?: number | null
                    comments?: string | null
                    areas_for_improvement?: string[] | null
                    strengths?: string[] | null
                    next_steps?: string | null
                    reviewed_at?: string
                }
                Update: {
                    id?: string
                    session_id?: string
                    instructor_id?: string
                    overall_rating?: number | null
                    technical_accuracy?: number | null
                    procedure_compliance?: number | null
                    decision_making?: number | null
                    comments?: string | null
                    areas_for_improvement?: string[] | null
                    strengths?: string[] | null
                    next_steps?: string | null
                    reviewed_at?: string
                }
            }

            // ==================================================================
            // GAMIFICATION
            // ==================================================================
            achievements: {
                Row: {
                    id: string
                    code: string
                    name: string
                    description: string | null
                    icon_url: string | null
                    category: string | null
                    criteria: Json
                    points: number
                }
                Insert: {
                    id?: string
                    code: string
                    name: string
                    description?: string | null
                    icon_url?: string | null
                    category?: string | null
                    criteria: Json
                    points?: number
                }
                Update: {
                    id?: string
                    code?: string
                    name?: string
                    description?: string | null
                    icon_url?: string | null
                    category?: string | null
                    criteria?: Json
                    points?: number
                }
            }

            user_achievements: {
                Row: {
                    id: string
                    user_id: string
                    achievement_id: string
                    unlocked_at: string
                    progress: number
                }
                Insert: {
                    id?: string
                    user_id: string
                    achievement_id: string
                    unlocked_at?: string
                    progress?: number
                }
                Update: {
                    id?: string
                    user_id?: string
                    achievement_id?: string
                    unlocked_at?: string
                    progress?: number
                }
            }

            // ==================================================================
            // SYSTEM
            // ==================================================================
            system_logs: {
                Row: {
                    id: string
                    user_id: string | null
                    action: string
                    resource_type: string | null
                    resource_id: string | null
                    ip_address: string | null
                    user_agent: string | null
                    details: Json | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id?: string | null
                    action: string
                    resource_type?: string | null
                    resource_id?: string | null
                    ip_address?: string | null
                    user_agent?: string | null
                    details?: Json | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string | null
                    action?: string
                    resource_type?: string | null
                    resource_id?: string | null
                    ip_address?: string | null
                    user_agent?: string | null
                    details?: Json | null
                    created_at?: string
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            get_user_stats: {
                Args: {
                    p_user_id: string
                }
                Returns: {
                    total_sessions: number
                    completed_sessions: number
                    total_flight_time: number
                    average_score: number
                    achievements_count: number
                    total_points: number
                }[]
            }
            get_instructor_dashboard: {
                Args: {
                    p_instructor_id: string
                }
                Returns: {
                    student_id: string
                    student_name: string
                    total_sessions: number
                    recent_session_date: string
                    average_score: number
                    pending_reviews: number
                }[]
            }
            check_achievement_unlock: {
                Args: {
                    p_user_id: string
                }
                Returns: {
                    achievement_id: string
                    progress: number
                    unlocked: boolean
                }[]
            }
            get_airport_procedures: {
                Args: {
                    p_airport_icao: string
                }
                Returns: {
                    sids: Json
                    stars: Json
                    approaches: Json
                    runways: Json
                }[]
            }
            get_weather_briefing: {
                Args: {
                    p_departure_icao: string
                    p_arrival_icao: string
                    p_alternate_icao: string | null
                }
                Returns: {
                    departure_metar: Json
                    departure_taf: Json
                    arrival_metar: Json
                    arrival_taf: Json
                    alternate_metar: Json | null
                    winds_aloft: Json
                }[]
            }
        }
        Enums: {
            user_role: UserRole
            session_type: SessionType
            completion_status: CompletionStatus
            difficulty_level: DifficultyLevel
            scenario_category: ScenarioCategory
            navaid_type: NavaidType
            approach_type: ApproachType
            approach_category: ApproachCategory
            airway_type: AirwayType
            weather_report_type: WeatherReportType
            flight_phase: FlightPhase
        }
    }
}

// ============================================================================
// HELPER TYPE EXPORTS
// ============================================================================

export type Tables = Database['public']['Tables']
export type Enums = Database['public']['Enums']

// Table Row Types
export type User = Tables['users']['Row']
export type AircraftConfig = Tables['aircraft_configurations']['Row']
export type Airport = Tables['airports']['Row']
export type Runway = Tables['runways']['Row']
export type SID = Tables['sids']['Row']
export type STAR = Tables['stars']['Row']
export type Approach = Tables['approaches']['Row']
export type Airway = Tables['airways']['Row']
export type Navaid = Tables['navigation_database']['Row']
export type CompanyRoute = Tables['company_routes']['Row']
export type WeatherReport = Tables['weather_reports']['Row']
export type WindsAloft = Tables['winds_aloft']['Row']
export type Checklist = Tables['checklists']['Row']
export type ChecklistItem = Tables['checklist_items']['Row']
export type ChecklistProgress = Tables['session_checklist_progress']['Row']
export type TutorialProgressRecord = Tables['tutorial_progress']['Row']
export type ExamResultRecord = Tables['exam_results']['Row']
export type Scenario = Tables['scenarios']['Row']
export type TrainingSession = Tables['training_sessions']['Row']
export type FlightPlan = Tables['flight_plans']['Row']
export type PerformanceMetric = Tables['performance_metrics']['Row']
export type InstructorAssignment = Tables['instructor_assignments']['Row']
export type SessionReview = Tables['session_reviews']['Row']
export type Achievement = Tables['achievements']['Row']
export type UserAchievement = Tables['user_achievements']['Row']
export type SystemLog = Tables['system_logs']['Row']

// Insert Types
export type UserInsert = Tables['users']['Insert']
export type AirportInsert = Tables['airports']['Insert']
export type RunwayInsert = Tables['runways']['Insert']
export type SIDInsert = Tables['sids']['Insert']
export type STARInsert = Tables['stars']['Insert']
export type ApproachInsert = Tables['approaches']['Insert']
export type WeatherReportInsert = Tables['weather_reports']['Insert']
export type ChecklistInsert = Tables['checklists']['Insert']
export type ChecklistItemInsert = Tables['checklist_items']['Insert']
export type TrainingSessionInsert = Tables['training_sessions']['Insert']
export type FlightPlanInsert = Tables['flight_plans']['Insert']

// Update Types
export type UserUpdate = Tables['users']['Update']
export type TrainingSessionUpdate = Tables['training_sessions']['Update']
export type FlightPlanUpdate = Tables['flight_plans']['Update']
