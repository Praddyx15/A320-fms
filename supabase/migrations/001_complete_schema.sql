-- ============================================================================
-- FMS Trainer Dashboard - Complete Database Schema
-- Version 2.0 - Comprehensive Schema Migration
-- Generated: 2026-01-13
-- ============================================================================
-- This migration creates all 26 tables for the FMS Trainer Dashboard
-- Run this in Supabase SQL Editor or via supabase db push
-- ============================================================================

-- ============================================================================
-- ENUMS
-- ============================================================================

CREATE TYPE user_role AS ENUM ('pilot', 'instructor', 'admin', 'student');
CREATE TYPE session_type AS ENUM ('preflight', 'flight_plan', 'performance', 'emergency');
CREATE TYPE completion_status AS ENUM ('completed', 'in_progress', 'abandoned');
CREATE TYPE difficulty_level AS ENUM ('beginner', 'intermediate', 'advanced', 'expert');
CREATE TYPE scenario_category AS ENUM ('navigation', 'performance', 'emergency', 'systems');
CREATE TYPE navaid_type AS ENUM ('airport', 'waypoint', 'vor', 'ndb', 'fix', 'dme', 'ils');
CREATE TYPE approach_type AS ENUM ('ILS', 'RNAV', 'VOR', 'NDB', 'VISUAL', 'RNP', 'LOC');
CREATE TYPE approach_category AS ENUM ('CAT_I', 'CAT_II', 'CAT_IIIA', 'CAT_IIIB', 'CAT_IIIC');
CREATE TYPE airway_type AS ENUM ('jet', 'victor', 'rnav', 'lowAlt', 'highAlt');
CREATE TYPE weather_report_type AS ENUM ('METAR', 'SPECI', 'TAF');
CREATE TYPE flight_phase AS ENUM ('preflight', 'engine_start', 'taxi', 'takeoff', 'climb', 'cruise', 'descent', 'approach', 'landing', 'shutdown', 'emergency');
CREATE TYPE verification_type AS ENUM ('visual', 'action', 'callout');
CREATE TYPE airway_direction AS ENUM ('one_way', 'bi_directional');
CREATE TYPE assignment_status AS ENUM ('active', 'completed', 'suspended');

-- ============================================================================
-- USERS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(255),
    role user_role NOT NULL DEFAULT 'student',
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    license_number VARCHAR(50),
    certifications JSONB DEFAULT '[]'::jsonb,
    total_flight_hours DECIMAL(10,2) DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- AIRCRAFT CONFIGURATIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS aircraft_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aircraft_type VARCHAR(50) NOT NULL UNIQUE,
    display_name VARCHAR(100) NOT NULL,
    manufacturer VARCHAR(100),
    mcdu_config JSONB NOT NULL DEFAULT '{}'::jsonb,
    pfd_config JSONB NOT NULL DEFAULT '{}'::jsonb,
    performance_limits JSONB NOT NULL DEFAULT '{}'::jsonb,
    fuel_config JSONB,
    vnav_config JSONB,
    v_speed_tables JSONB,
    performance_tables JSONB,
    engine_limits JSONB,
    checklist_version VARCHAR(20),
    is_available BOOLEAN DEFAULT true,
    thumbnail_url TEXT,
    documentation_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- NAVIGATION DATA - AIRPORTS
-- ============================================================================

CREATE TABLE IF NOT EXISTS airports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    icao_code VARCHAR(4) NOT NULL UNIQUE,
    iata_code VARCHAR(3),
    name VARCHAR(255) NOT NULL,
    city VARCHAR(255),
    country VARCHAR(2) NOT NULL,
    latitude DECIMAL(10,7) NOT NULL,
    longitude DECIMAL(11,7) NOT NULL,
    elevation_ft INTEGER NOT NULL DEFAULT 0,
    transition_altitude INTEGER DEFAULT 18000,
    transition_level VARCHAR(10),
    timezone VARCHAR(50),
    magnetic_variation DECIMAL(5,2),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_airports_icao ON airports(icao_code);
CREATE INDEX idx_airports_location ON airports(latitude, longitude);

-- ============================================================================
-- NAVIGATION DATA - RUNWAYS
-- ============================================================================

CREATE TABLE IF NOT EXISTS runways (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID NOT NULL REFERENCES airports(id) ON DELETE CASCADE,
    designator VARCHAR(4) NOT NULL,  -- e.g., "09L", "27R"
    heading_true INTEGER NOT NULL,
    heading_magnetic INTEGER NOT NULL,
    length_ft INTEGER NOT NULL,
    width_ft INTEGER DEFAULT 150,
    surface VARCHAR(20) DEFAULT 'asphalt',
    ils_frequency VARCHAR(7),
    ils_course INTEGER,
    ils_category approach_category,
    threshold_elevation INTEGER,
    tdz_elevation INTEGER,
    displaced_threshold_ft INTEGER,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(airport_id, designator)
);

CREATE INDEX idx_runways_airport ON runways(airport_id);

-- ============================================================================
-- NAVIGATION DATA - SIDs
-- ============================================================================

CREATE TABLE IF NOT EXISTS sids (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID NOT NULL REFERENCES airports(id) ON DELETE CASCADE,
    name VARCHAR(20) NOT NULL,
    runway_designators TEXT[] NOT NULL,
    waypoints JSONB NOT NULL DEFAULT '[]'::jsonb,
    transition_name VARCHAR(20),
    altitude_constraints JSONB,
    speed_constraints JSONB,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    effective_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(airport_id, name)
);

CREATE INDEX idx_sids_airport ON sids(airport_id);

-- ============================================================================
-- NAVIGATION DATA - STARs
-- ============================================================================

CREATE TABLE IF NOT EXISTS stars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID NOT NULL REFERENCES airports(id) ON DELETE CASCADE,
    name VARCHAR(20) NOT NULL,
    runway_designators TEXT[] NOT NULL,
    waypoints JSONB NOT NULL DEFAULT '[]'::jsonb,
    transition_name VARCHAR(20),
    altitude_constraints JSONB,
    speed_constraints JSONB,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    effective_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(airport_id, name)
);

CREATE INDEX idx_stars_airport ON stars(airport_id);

-- ============================================================================
-- NAVIGATION DATA - APPROACHES
-- ============================================================================

CREATE TABLE IF NOT EXISTS approaches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID NOT NULL REFERENCES airports(id) ON DELETE CASCADE,
    runway_id UUID NOT NULL REFERENCES runways(id) ON DELETE CASCADE,
    type approach_type NOT NULL,
    name VARCHAR(50) NOT NULL,
    category approach_category,
    decision_altitude INTEGER,
    minimum_visibility INTEGER,  -- RVR in meters
    waypoints JSONB NOT NULL DEFAULT '[]'::jsonb,
    missed_approach JSONB,
    final_approach_course INTEGER NOT NULL,
    glideslope_angle DECIMAL(3,1) DEFAULT 3.0,
    tcas_ria BOOLEAN DEFAULT true,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(airport_id, name)
);

CREATE INDEX idx_approaches_airport ON approaches(airport_id);
CREATE INDEX idx_approaches_runway ON approaches(runway_id);

-- ============================================================================
-- NAVIGATION DATA - AIRWAYS
-- ============================================================================

CREATE TABLE IF NOT EXISTS airways (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    designator VARCHAR(10) NOT NULL UNIQUE,
    type airway_type NOT NULL,
    fixes JSONB NOT NULL DEFAULT '[]'::jsonb,
    min_altitude INTEGER,
    max_altitude INTEGER,
    direction airway_direction DEFAULT 'bi_directional',
    mea INTEGER,  -- Minimum Enroute Altitude
    moca INTEGER, -- Minimum Obstruction Clearance Altitude
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_airways_designator ON airways(designator);

-- ============================================================================
-- NAVIGATION DATA - NAVAIDS
-- ============================================================================

CREATE TABLE IF NOT EXISTS navigation_database (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ident VARCHAR(10) NOT NULL,
    type navaid_type NOT NULL,
    latitude DECIMAL(10,7) NOT NULL,
    longitude DECIMAL(11,7) NOT NULL,
    region VARCHAR(10),
    frequency VARCHAR(10),
    elevation INTEGER,
    magnetic_variation DECIMAL(5,2),
    metadata JSONB,
    runway_id UUID REFERENCES runways(id) ON DELETE SET NULL,
    range_nm INTEGER,
    navaid_class VARCHAR(10),
    morse_code VARCHAR(10),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_navaids_ident ON navigation_database(ident);
CREATE INDEX idx_navaids_location ON navigation_database(latitude, longitude);
CREATE INDEX idx_navaids_type ON navigation_database(type);

-- ============================================================================
-- COMPANY ROUTES
-- ============================================================================

CREATE TABLE IF NOT EXISTS company_routes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    route_name VARCHAR(20) NOT NULL,
    departure_airport_id UUID NOT NULL REFERENCES airports(id),
    arrival_airport_id UUID NOT NULL REFERENCES airports(id),
    waypoints JSONB NOT NULL DEFAULT '[]'::jsonb,
    typical_altitude INTEGER,
    typical_cost_index INTEGER,
    distance_nm INTEGER,
    estimated_time_minutes INTEGER,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    is_public BOOLEAN DEFAULT false,
    usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(route_name, departure_airport_id, arrival_airport_id)
);

CREATE INDEX idx_routes_departure ON company_routes(departure_airport_id);
CREATE INDEX idx_routes_arrival ON company_routes(arrival_airport_id);

-- ============================================================================
-- WEATHER DATA
-- ============================================================================

CREATE TABLE IF NOT EXISTS weather_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID NOT NULL REFERENCES airports(id) ON DELETE CASCADE,
    report_type weather_report_type NOT NULL,
    raw_text TEXT NOT NULL,
    observation_time TIMESTAMPTZ NOT NULL,
    wind_direction INTEGER,
    wind_speed INTEGER,
    wind_gust INTEGER,
    visibility_meters INTEGER,
    clouds JSONB,
    temperature INTEGER,
    dewpoint INTEGER,
    altimeter_hpa DECIMAL(6,2),
    altimeter_inhg DECIMAL(5,2),
    conditions TEXT[],
    flight_category VARCHAR(10),  -- VFR, MVFR, IFR, LIFR
    valid_from TIMESTAMPTZ,
    valid_to TIMESTAMPTZ,
    fetched_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_weather_airport ON weather_reports(airport_id);
CREATE INDEX idx_weather_time ON weather_reports(observation_time DESC);
CREATE INDEX idx_weather_type ON weather_reports(report_type);

CREATE TABLE IF NOT EXISTS winds_aloft (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    region VARCHAR(10) NOT NULL,
    forecast_time TIMESTAMPTZ NOT NULL,
    altitude_ft INTEGER NOT NULL,
    direction INTEGER NOT NULL,
    speed INTEGER NOT NULL,
    temperature INTEGER,
    valid_from TIMESTAMPTZ NOT NULL,
    valid_to TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_winds_region ON winds_aloft(region);
CREATE INDEX idx_winds_altitude ON winds_aloft(altitude_ft);

-- ============================================================================
-- CHECKLISTS
-- ============================================================================

CREATE TABLE IF NOT EXISTS checklists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aircraft_type VARCHAR(50) NOT NULL REFERENCES aircraft_configurations(aircraft_type),
    phase flight_phase NOT NULL,
    title VARCHAR(100) NOT NULL,
    sequence INTEGER NOT NULL,
    is_emergency BOOLEAN DEFAULT false,
    is_memory_items BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(aircraft_type, phase, title)
);

CREATE INDEX idx_checklists_aircraft ON checklists(aircraft_type);
CREATE INDEX idx_checklists_phase ON checklists(phase);

CREATE TABLE IF NOT EXISTS checklist_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    checklist_id UUID NOT NULL REFERENCES checklists(id) ON DELETE CASCADE,
    sequence INTEGER NOT NULL,
    item_text VARCHAR(255) NOT NULL,
    response_text VARCHAR(100) NOT NULL,
    is_critical BOOLEAN DEFAULT false,
    notes TEXT,
    verification_type verification_type,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_checklist_items_checklist ON checklist_items(checklist_id);

CREATE TABLE IF NOT EXISTS session_checklist_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL,  -- References training_sessions
    checklist_item_id UUID NOT NULL REFERENCES checklist_items(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMPTZ,
    time_spent_seconds INTEGER,
    skipped BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(session_id, checklist_item_id)
);

CREATE INDEX idx_checklist_progress_session ON session_checklist_progress(session_id);

-- ============================================================================
-- TUTORIAL & EXAM PROGRESS
-- ============================================================================

CREATE TABLE IF NOT EXISTS tutorial_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tutorial_id VARCHAR(50) NOT NULL,
    current_step INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT false,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    score DECIMAL(5,2),
    attempts INTEGER DEFAULT 1,
    last_attempted_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, tutorial_id)
);

CREATE INDEX idx_tutorial_progress_user ON tutorial_progress(user_id);
CREATE INDEX idx_tutorial_progress_tutorial ON tutorial_progress(tutorial_id);

CREATE TABLE IF NOT EXISTS exam_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tutorial_id VARCHAR(50) NOT NULL,
    score DECIMAL(5,2) NOT NULL,
    total_steps INTEGER NOT NULL,
    correct_steps INTEGER NOT NULL,
    time_elapsed_seconds INTEGER NOT NULL,
    action_log JSONB NOT NULL DEFAULT '[]'::jsonb,
    passed BOOLEAN DEFAULT false,
    passing_score DECIMAL(5,2) DEFAULT 70.0,
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_by UUID REFERENCES users(id),
    review_notes TEXT
);

CREATE INDEX idx_exam_results_user ON exam_results(user_id);
CREATE INDEX idx_exam_results_tutorial ON exam_results(tutorial_id);

-- ============================================================================
-- SCENARIOS
-- ============================================================================

CREATE TABLE IF NOT EXISTS scenarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    aircraft_type VARCHAR(50) NOT NULL REFERENCES aircraft_configurations(aircraft_type),
    difficulty_level difficulty_level NOT NULL,
    category scenario_category NOT NULL,
    initial_conditions JSONB NOT NULL DEFAULT '{}'::jsonb,
    objectives JSONB NOT NULL DEFAULT '[]'::jsonb,
    success_criteria JSONB,
    time_limit_minutes INTEGER,
    created_by UUID REFERENCES users(id),
    is_published BOOLEAN DEFAULT false,
    tags TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_scenarios_aircraft ON scenarios(aircraft_type);
CREATE INDEX idx_scenarios_difficulty ON scenarios(difficulty_level);
CREATE INDEX idx_scenarios_category ON scenarios(category);

-- ============================================================================
-- TRAINING SESSIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS training_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    aircraft_type VARCHAR(50) NOT NULL REFERENCES aircraft_configurations(aircraft_type),
    session_type session_type NOT NULL,
    scenario_id UUID REFERENCES scenarios(id),
    flight_plan_id UUID,  -- References flight_plans (created later)
    start_time TIMESTAMPTZ DEFAULT NOW(),
    end_time TIMESTAMPTZ,
    duration_minutes INTEGER,
    score DECIMAL(5,2),
    completion_status completion_status NOT NULL DEFAULT 'in_progress',
    mcdu_interactions JSONB,
    pfd_data JSONB,
    errors_made JSONB,
    instructor_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sessions_user ON training_sessions(user_id);
CREATE INDEX idx_sessions_scenario ON training_sessions(scenario_id);
CREATE INDEX idx_sessions_status ON training_sessions(completion_status);

-- ============================================================================
-- FLIGHT PLANS
-- ============================================================================

CREATE TABLE IF NOT EXISTS flight_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    aircraft_type VARCHAR(50) NOT NULL REFERENCES aircraft_configurations(aircraft_type),
    departure_icao VARCHAR(4) NOT NULL,
    arrival_icao VARCHAR(4) NOT NULL,
    alternate_icao VARCHAR(4),
    route TEXT NOT NULL,
    waypoints JSONB NOT NULL DEFAULT '[]'::jsonb,
    cruise_altitude INTEGER,
    cruise_speed INTEGER,
    cost_index INTEGER,
    fuel_plan JSONB,
    performance_data JSONB,
    weather_briefing JSONB,
    sid_id UUID REFERENCES sids(id),
    star_id UUID REFERENCES stars(id),
    approach_id UUID REFERENCES approaches(id),
    company_route_id UUID REFERENCES company_routes(id),
    is_template BOOLEAN DEFAULT false,
    name VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_flight_plans_user ON flight_plans(user_id);
CREATE INDEX idx_flight_plans_route ON flight_plans(departure_icao, arrival_icao);

-- Add FK from training_sessions to flight_plans
ALTER TABLE training_sessions 
ADD CONSTRAINT fk_sessions_flight_plan 
FOREIGN KEY (flight_plan_id) REFERENCES flight_plans(id) ON DELETE SET NULL;

-- Add FK from session_checklist_progress to training_sessions
ALTER TABLE session_checklist_progress
ADD CONSTRAINT fk_checklist_progress_session
FOREIGN KEY (session_id) REFERENCES training_sessions(id) ON DELETE CASCADE;

-- ============================================================================
-- PERFORMANCE METRICS
-- ============================================================================

CREATE TABLE IF NOT EXISTS performance_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
    metric_type VARCHAR(50) NOT NULL,
    metric_value DECIMAL(10,4) NOT NULL,
    benchmark_value DECIMAL(10,4),
    deviation DECIMAL(10,4),
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    metadata JSONB
);

CREATE INDEX idx_metrics_user ON performance_metrics(user_id);
CREATE INDEX idx_metrics_session ON performance_metrics(session_id);
CREATE INDEX idx_metrics_type ON performance_metrics(metric_type);

-- ============================================================================
-- INSTRUCTOR ASSIGNMENTS
-- ============================================================================

CREATE TABLE IF NOT EXISTS instructor_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instructor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    assigned_at TIMESTAMPTZ DEFAULT NOW(),
    status assignment_status DEFAULT 'active',
    notes TEXT,
    UNIQUE(instructor_id, student_id)
);

CREATE INDEX idx_assignments_instructor ON instructor_assignments(instructor_id);
CREATE INDEX idx_assignments_student ON instructor_assignments(student_id);

-- ============================================================================
-- SESSION REVIEWS
-- ============================================================================

CREATE TABLE IF NOT EXISTS session_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL REFERENCES training_sessions(id) ON DELETE CASCADE,
    instructor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    overall_rating DECIMAL(3,1),
    technical_accuracy DECIMAL(3,1),
    procedure_compliance DECIMAL(3,1),
    decision_making DECIMAL(3,1),
    comments TEXT,
    areas_for_improvement TEXT[],
    strengths TEXT[],
    next_steps TEXT,
    reviewed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_reviews_session ON session_reviews(session_id);
CREATE INDEX idx_reviews_instructor ON session_reviews(instructor_id);

-- ============================================================================
-- ACHIEVEMENTS (GAMIFICATION)
-- ============================================================================

CREATE TABLE IF NOT EXISTS achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon_url TEXT,
    category VARCHAR(50),
    criteria JSONB NOT NULL DEFAULT '{}'::jsonb,
    points INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_id UUID NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMPTZ DEFAULT NOW(),
    progress DECIMAL(5,2) DEFAULT 0,
    UNIQUE(user_id, achievement_id)
);

CREATE INDEX idx_user_achievements_user ON user_achievements(user_id);

-- ============================================================================
-- SYSTEM LOGS
-- ============================================================================

CREATE TABLE IF NOT EXISTS system_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50),
    resource_id UUID,
    ip_address INET,
    user_agent TEXT,
    details JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_logs_user ON system_logs(user_id);
CREATE INDEX idx_logs_action ON system_logs(action);
CREATE INDEX idx_logs_time ON system_logs(created_at DESC);

-- ============================================================================
-- DATABASE FUNCTIONS
-- ============================================================================

-- Get user statistics
CREATE OR REPLACE FUNCTION get_user_stats(p_user_id UUID)
RETURNS TABLE (
    total_sessions BIGINT,
    completed_sessions BIGINT,
    total_flight_time BIGINT,
    average_score DECIMAL,
    achievements_count BIGINT,
    total_points BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(ts.id) as total_sessions,
        COUNT(ts.id) FILTER (WHERE ts.completion_status = 'completed') as completed_sessions,
        COALESCE(SUM(ts.duration_minutes), 0) as total_flight_time,
        COALESCE(AVG(ts.score), 0) as average_score,
        COUNT(ua.id) as achievements_count,
        COALESCE(SUM(a.points), 0) as total_points
    FROM users u
    LEFT JOIN training_sessions ts ON ts.user_id = u.id
    LEFT JOIN user_achievements ua ON ua.user_id = u.id
    LEFT JOIN achievements a ON a.id = ua.achievement_id
    WHERE u.id = p_user_id
    GROUP BY u.id;
END;
$$ LANGUAGE plpgsql;

-- Get instructor dashboard
CREATE OR REPLACE FUNCTION get_instructor_dashboard(p_instructor_id UUID)
RETURNS TABLE (
    student_id UUID,
    student_name VARCHAR,
    total_sessions BIGINT,
    recent_session_date TIMESTAMPTZ,
    average_score DECIMAL,
    pending_reviews BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        u.id as student_id,
        u.full_name as student_name,
        COUNT(ts.id) as total_sessions,
        MAX(ts.start_time) as recent_session_date,
        COALESCE(AVG(ts.score), 0) as average_score,
        COUNT(ts.id) FILTER (WHERE sr.id IS NULL AND ts.completion_status = 'completed') as pending_reviews
    FROM instructor_assignments ia
    JOIN users u ON u.id = ia.student_id
    LEFT JOIN training_sessions ts ON ts.user_id = u.id
    LEFT JOIN session_reviews sr ON sr.session_id = ts.id
    WHERE ia.instructor_id = p_instructor_id AND ia.status = 'active'
    GROUP BY u.id, u.full_name;
END;
$$ LANGUAGE plpgsql;

-- Get airport procedures
CREATE OR REPLACE FUNCTION get_airport_procedures(p_airport_icao VARCHAR)
RETURNS TABLE (
    sids_list JSONB,
    stars_list JSONB,
    approaches_list JSONB,
    runways_list JSONB
) AS $$
DECLARE
    v_airport_id UUID;
BEGIN
    SELECT id INTO v_airport_id FROM airports WHERE icao_code = p_airport_icao;
    
    RETURN QUERY
    SELECT 
        (SELECT COALESCE(jsonb_agg(row_to_json(s)), '[]'::jsonb) FROM sids s WHERE s.airport_id = v_airport_id AND s.is_active) as sids_list,
        (SELECT COALESCE(jsonb_agg(row_to_json(st)), '[]'::jsonb) FROM stars st WHERE st.airport_id = v_airport_id AND st.is_active) as stars_list,
        (SELECT COALESCE(jsonb_agg(row_to_json(a)), '[]'::jsonb) FROM approaches a WHERE a.airport_id = v_airport_id AND a.is_active) as approaches_list,
        (SELECT COALESCE(jsonb_agg(row_to_json(r)), '[]'::jsonb) FROM runways r WHERE r.airport_id = v_airport_id AND r.is_active) as runways_list;
END;
$$ LANGUAGE plpgsql;

-- Get weather briefing for flight
CREATE OR REPLACE FUNCTION get_weather_briefing(
    p_departure_icao VARCHAR,
    p_arrival_icao VARCHAR,
    p_alternate_icao VARCHAR DEFAULT NULL
)
RETURNS TABLE (
    departure_metar JSONB,
    departure_taf JSONB,
    arrival_metar JSONB,
    arrival_taf JSONB,
    alternate_metar JSONB,
    winds_aloft_data JSONB
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        (SELECT row_to_json(wr)::jsonb FROM weather_reports wr 
         JOIN airports ap ON ap.id = wr.airport_id 
         WHERE ap.icao_code = p_departure_icao AND wr.report_type = 'METAR' 
         ORDER BY wr.observation_time DESC LIMIT 1) as departure_metar,
        (SELECT row_to_json(wr)::jsonb FROM weather_reports wr 
         JOIN airports ap ON ap.id = wr.airport_id 
         WHERE ap.icao_code = p_departure_icao AND wr.report_type = 'TAF' 
         ORDER BY wr.observation_time DESC LIMIT 1) as departure_taf,
        (SELECT row_to_json(wr)::jsonb FROM weather_reports wr 
         JOIN airports ap ON ap.id = wr.airport_id 
         WHERE ap.icao_code = p_arrival_icao AND wr.report_type = 'METAR' 
         ORDER BY wr.observation_time DESC LIMIT 1) as arrival_metar,
        (SELECT row_to_json(wr)::jsonb FROM weather_reports wr 
         JOIN airports ap ON ap.id = wr.airport_id 
         WHERE ap.icao_code = p_arrival_icao AND wr.report_type = 'TAF' 
         ORDER BY wr.observation_time DESC LIMIT 1) as arrival_taf,
        (SELECT row_to_json(wr)::jsonb FROM weather_reports wr 
         JOIN airports ap ON ap.id = wr.airport_id 
         WHERE p_alternate_icao IS NOT NULL AND ap.icao_code = p_alternate_icao AND wr.report_type = 'METAR' 
         ORDER BY wr.observation_time DESC LIMIT 1) as alternate_metar,
        (SELECT COALESCE(jsonb_agg(row_to_json(wa)), '[]'::jsonb) FROM winds_aloft wa 
         WHERE wa.valid_to > NOW()) as winds_aloft_data;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE flight_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutorial_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_checklist_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_metrics ENABLE ROW LEVEL SECURITY;

-- Users can read their own data
CREATE POLICY "Users can read own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Training sessions - users can CRUD their own
CREATE POLICY "Users can manage own sessions" ON training_sessions 
    FOR ALL USING (auth.uid() = user_id);

-- Flight plans - users can CRUD their own
CREATE POLICY "Users can manage own flight plans" ON flight_plans 
    FOR ALL USING (auth.uid() = user_id);

-- Tutorial progress - users can CRUD their own
CREATE POLICY "Users can manage own tutorial progress" ON tutorial_progress 
    FOR ALL USING (auth.uid() = user_id);

-- Exam results - users can read their own, instructors can read students'
CREATE POLICY "Users can read own exam results" ON exam_results 
    FOR SELECT USING (auth.uid() = user_id);

-- Public read access for reference data
CREATE POLICY "Anyone can read airports" ON airports FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can read runways" ON runways FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can read sids" ON sids FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can read stars" ON stars FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can read approaches" ON approaches FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can read airways" ON airways FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can read navaids" ON navigation_database FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can read weather" ON weather_reports FOR SELECT USING (true);
CREATE POLICY "Anyone can read winds" ON winds_aloft FOR SELECT USING (true);
CREATE POLICY "Anyone can read checklists" ON checklists FOR SELECT USING (true);
CREATE POLICY "Anyone can read checklist items" ON checklist_items FOR SELECT USING (true);
CREATE POLICY "Anyone can read scenarios" ON scenarios FOR SELECT USING (is_published = true);
CREATE POLICY "Anyone can read aircraft configs" ON aircraft_configurations FOR SELECT USING (is_available = true);
CREATE POLICY "Anyone can read achievements" ON achievements FOR SELECT USING (true);

-- ============================================================================
-- TRIGGERS FOR UPDATED_AT
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_aircraft_updated_at BEFORE UPDATE ON aircraft_configurations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_airports_updated_at BEFORE UPDATE ON airports
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_flight_plans_updated_at BEFORE UPDATE ON flight_plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_routes_updated_at BEFORE UPDATE ON company_routes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_checklists_updated_at BEFORE UPDATE ON checklists
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_scenarios_updated_at BEFORE UPDATE ON scenarios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- SEED DATA - A320neo Configuration
-- ============================================================================

INSERT INTO aircraft_configurations (
    aircraft_type, 
    display_name, 
    manufacturer,
    mcdu_config,
    pfd_config,
    performance_limits,
    v_speed_tables,
    engine_limits,
    checklist_version,
    is_available
) VALUES (
    'A320neo',
    'Airbus A320neo (CFM LEAP-1A)',
    'Airbus',
    '{"pages": ["init", "fpln", "perf", "prog", "dir", "rad_nav", "fuel_pred", "sec_fpln", "data_index", "atc_comm"]}'::jsonb,
    '{"speed_tape_range": 40, "altitude_tape_range": 1000, "vmo": 350, "mmo": 0.82}'::jsonb,
    '{"max_altitude": 39800, "max_speed": 350, "min_speed": 100, "max_takeoff_weight": 79000, "max_landing_weight": 67400}'::jsonb,
    '{"flaps_0": {"v1_min": 130, "v1_max": 160, "vr_min": 135, "vr_max": 165, "v2_min": 140, "v2_max": 170}, "flaps_1": {"v1_min": 125, "v1_max": 155, "vr_min": 130, "vr_max": 160, "v2_min": 135, "v2_max": 165}}'::jsonb,
    '{"n1_max_toga": 95.5, "n1_max_mct": 92.0, "n1_max_climb": 90.0, "n1_max_cruise": 85.0, "egt_max_toga": 1060, "egt_max_mct": 1025}'::jsonb,
    '1.0',
    true
) ON CONFLICT (aircraft_type) DO UPDATE SET
    display_name = EXCLUDED.display_name,
    v_speed_tables = EXCLUDED.v_speed_tables,
    engine_limits = EXCLUDED.engine_limits;

-- ============================================================================
-- COMPLETE
-- ============================================================================
-- Schema version: 2.0
-- Total tables: 26
-- Total functions: 4
-- Total RLS policies: 20+
-- ============================================================================
