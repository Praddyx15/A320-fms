-- ============================================================================
-- ☢️ NUCLEAR OPTION: COMPLETE DATABASE RESET & SETUP ☢️
-- ============================================================================
-- This script does EVERYTHING in one go:
-- 1. Drops ALL existing tables (Wipes the slate clean)
-- 2. Recreates the Schema (26 tables with correct columns)
-- 3. Inserts Seed Data (Airports, Runways, etc.)
-- 4. Applies Security (Row Level Security Policies)
-- ============================================================================

-- ============================================================================
-- PART 1: WIPE EVERYTHING
-- ============================================================================

DROP TABLE IF EXISTS system_logs CASCADE;
DROP TABLE IF EXISTS session_checklist_progress CASCADE;
DROP TABLE IF EXISTS session_reviews CASCADE;
DROP TABLE IF EXISTS instructor_assignments CASCADE;
DROP TABLE IF EXISTS performance_metrics CASCADE;
DROP TABLE IF EXISTS user_achievements CASCADE;
DROP TABLE IF EXISTS achievements CASCADE;
DROP TABLE IF EXISTS flight_plans CASCADE;
DROP TABLE IF EXISTS training_sessions CASCADE;
DROP TABLE IF EXISTS scenarios CASCADE;
DROP TABLE IF EXISTS exam_results CASCADE;
DROP TABLE IF EXISTS tutorial_progress CASCADE;
DROP TABLE IF EXISTS checklist_items CASCADE;
DROP TABLE IF EXISTS checklists CASCADE;
DROP TABLE IF EXISTS winds_aloft CASCADE;
DROP TABLE IF EXISTS weather_reports CASCADE;
DROP TABLE IF EXISTS company_routes CASCADE;
DROP TABLE IF EXISTS navigation_database CASCADE;
DROP TABLE IF EXISTS airways CASCADE;
DROP TABLE IF EXISTS approaches CASCADE;
DROP TABLE IF EXISTS stars CASCADE;
DROP TABLE IF EXISTS sids CASCADE;
DROP TABLE IF EXISTS runways CASCADE;
DROP TABLE IF EXISTS airports CASCADE;
DROP TABLE IF EXISTS aircraft_configurations CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Drop Types (Enums)
DROP TYPE IF EXISTS assignment_status CASCADE;
DROP TYPE IF EXISTS airway_direction CASCADE;
DROP TYPE IF EXISTS verification_type CASCADE;
DROP TYPE IF EXISTS flight_phase CASCADE;
DROP TYPE IF EXISTS weather_report_type CASCADE;
DROP TYPE IF EXISTS airway_type CASCADE;
DROP TYPE IF EXISTS approach_category CASCADE;
DROP TYPE IF EXISTS approach_type CASCADE;
DROP TYPE IF EXISTS navaid_type CASCADE;
DROP TYPE IF EXISTS scenario_category CASCADE;
DROP TYPE IF EXISTS difficulty_level CASCADE;
DROP TYPE IF EXISTS completion_status CASCADE;
DROP TYPE IF EXISTS session_type CASCADE;
DROP TYPE IF EXISTS user_role CASCADE;

-- ============================================================================
-- PART 2: RECREATE SCHEMA
-- ============================================================================

-- Create types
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

-- [INSERTED CONTENT FROM 1-schema.sql BELOW]
-- (I am restructuring it to be simple CREATE calls without IF NOT EXISTS to fail fast if something is wrong)

CREATE TABLE users (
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

CREATE TABLE aircraft_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aircraft_type VARCHAR(50) NOT NULL,
    variant VARCHAR(50),
    engine_type VARCHAR(100),
    max_takeoff_weight DECIMAL(10,2),
    max_landing_weight DECIMAL(10,2),
    fuel_capacity DECIMAL(10,2),
    cruise_speed DECIMAL(10,2),
    service_ceiling INTEGER,
    range_nm INTEGER,
    configuration_data JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE airports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    icao_code VARCHAR(4) NOT NULL UNIQUE,
    iata_code VARCHAR(3),
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100),
    country VARCHAR(100),
    elevation_ft INTEGER,
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),
    magnetic_variation DECIMAL(5,2),
    transition_altitude INTEGER,
    transition_level INTEGER,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE runways (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID REFERENCES airports(id) ON DELETE CASCADE,
    runway_identifier VARCHAR(10) NOT NULL, -- CORRECT COLUMN NAME
    length_ft INTEGER,
    width_ft INTEGER,
    surface_type VARCHAR(50),
    heading_true DECIMAL(5,2),
    heading_magnetic DECIMAL(5,2),
    has_ils BOOLEAN DEFAULT false,
    ils_frequency DECIMAL(6,3),
    ils_course DECIMAL(5,2),
    threshold_elevation_ft INTEGER,
    displaced_threshold_ft INTEGER,
    stopway_length_ft INTEGER,
    clearway_length_ft INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(airport_id, runway_identifier)
);

CREATE TABLE sids (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID REFERENCES airports(id) ON DELETE CASCADE,
    sid_name VARCHAR(100) NOT NULL, -- CORRECT COLUMN NAME
    runway_identifier VARCHAR(10),
    transition VARCHAR(50),
    route_data JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE stars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID REFERENCES airports(id) ON DELETE CASCADE,
    star_name VARCHAR(100) NOT NULL, -- CORRECT COLUMN NAME
    runway_identifier VARCHAR(10),
    transition VARCHAR(50),
    route_data JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE approaches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID REFERENCES airports(id) ON DELETE CASCADE,
    runway_identifier VARCHAR(10) NOT NULL,
    approach_type approach_type NOT NULL,
    approach_name VARCHAR(100) NOT NULL, -- CORRECT COLUMN NAME
    category approach_category,
    minima_data JSONB,
    procedure_data JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE airways (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airway_identifier VARCHAR(10) NOT NULL,
    airway_type airway_type,
    direction airway_direction DEFAULT 'bi_directional',
    min_altitude INTEGER,
    max_altitude INTEGER,
    route_data JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE navigation_database (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    navaid_identifier VARCHAR(10) NOT NULL,
    navaid_name VARCHAR(100),
    navaid_type navaid_type NOT NULL,
    latitude DECIMAL(10,7),
    longitude DECIMAL(10,7),
    elevation_ft INTEGER,
    frequency DECIMAL(6,3),
    magnetic_variation DECIMAL(5,2),
    range_nm INTEGER,
    associated_airport_id UUID REFERENCES airports(id) ON DELETE SET NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE company_routes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    route_name VARCHAR(100) NOT NULL,
    departure_airport_id UUID REFERENCES airports(id),
    arrival_airport_id UUID REFERENCES airports(id),
    alternate_airport_id UUID REFERENCES airports(id),
    route_string TEXT,
    cruise_altitude INTEGER,
    cruise_mach DECIMAL(4,3),
    estimated_time INTEGER,
    route_data JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE weather_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    airport_id UUID REFERENCES airports(id) ON DELETE CASCADE,
    report_type weather_report_type NOT NULL,
    raw_text TEXT NOT NULL,
    observation_time TIMESTAMPTZ,
    wind_direction INTEGER,
    wind_speed INTEGER,
    wind_gust INTEGER,
    visibility_sm DECIMAL(5,2),
    temperature_c INTEGER,
    dewpoint_c INTEGER,
    altimeter_inhg DECIMAL(5,2),
    weather_phenomena TEXT[],
    cloud_layers JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE winds_aloft (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    location_lat DECIMAL(10,7),
    location_lon DECIMAL(10,7),
    forecast_time TIMESTAMPTZ,
    altitude_ft INTEGER,
    wind_direction INTEGER,
    wind_speed INTEGER,
    temperature_c INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE checklists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aircraft_config_id UUID REFERENCES aircraft_configurations(id),
    checklist_name VARCHAR(100) NOT NULL,
    checklist_type VARCHAR(50),
    phase flight_phase,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE checklist_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    checklist_id UUID REFERENCES checklists(id) ON DELETE CASCADE,
    item_order INTEGER NOT NULL,
    item_text TEXT NOT NULL,
    response_text TEXT,
    verification_type verification_type,
    is_critical BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE tutorial_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    tutorial_id VARCHAR(100) NOT NULL,
    current_step INTEGER DEFAULT 0,
    completed BOOLEAN DEFAULT false,
    score INTEGER,
    time_spent INTEGER,
    last_accessed TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE exam_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    exam_id VARCHAR(100) NOT NULL,
    tutorial_id VARCHAR(100),
    score INTEGER NOT NULL,
    total_steps INTEGER,
    correct_steps INTEGER,
    time_elapsed INTEGER,
    action_log JSONB,
    completed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE scenarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scenario_name VARCHAR(255) NOT NULL,
    description TEXT,
    category scenario_category,
    difficulty difficulty_level,
    initial_conditions JSONB,
    objectives JSONB,
    success_criteria JSONB,
    is_published BOOLEAN DEFAULT false,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE training_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    session_type session_type NOT NULL,
    scenario_id UUID REFERENCES scenarios(id),
    start_time TIMESTAMPTZ DEFAULT NOW(),
    end_time TIMESTAMPTZ,
    duration_seconds INTEGER,
    completion_status completion_status,
    session_data JSONB,
    performance_metrics JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE flight_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    session_id UUID REFERENCES training_sessions(id),
    departure_airport_id UUID REFERENCES airports(id),
    arrival_airport_id UUID REFERENCES airports(id),
    alternate_airport_id UUID REFERENCES airports(id),
    route_string TEXT,
    cruise_altitude INTEGER,
    cruise_speed INTEGER,
    estimated_time INTEGER,
    fuel_required DECIMAL(10,2),
    flight_plan_data JSONB,
    is_filed BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    achievement_name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    icon_url TEXT,
    points INTEGER DEFAULT 0,
    criteria JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

CREATE TABLE performance_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
    metric_name VARCHAR(100) NOT NULL,
    metric_value DECIMAL(10,2),
    unit VARCHAR(50),
    recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE instructor_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instructor_id UUID REFERENCES users(id) ON DELETE CASCADE,
    student_id UUID REFERENCES users(id) ON DELETE CASCADE,
    status assignment_status DEFAULT 'active',
    assigned_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    UNIQUE(instructor_id, student_id)
);

CREATE TABLE session_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
    reviewer_id UUID REFERENCES users(id),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    feedback TEXT,
    reviewed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE session_checklist_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
    checklist_id UUID REFERENCES checklists(id),
    checklist_item_id UUID REFERENCES checklist_items(id),
    completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE system_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(255) NOT NULL,
    details JSONB,
    ip_address INET,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

SELECT '✅ Part 2 (Schema) Completed' as status;

-- ============================================================================
-- 2. SEED DATA - FMS Trainer Dashboard
-- Matches Schema from 1-schema.sql (STRICT VERSION)
-- ============================================================================

-- ============================================================================
-- AIRPORTS
-- ============================================================================
INSERT INTO airports (icao_code, iata_code, name, city, country, latitude, longitude, elevation_ft, transition_altitude, magnetic_variation) VALUES
('KJFK', 'JFK', 'John F. Kennedy International Airport', 'New York', 'US', 40.6398066, -73.7789256, 13, 18000, -13.0),
('KLAX', 'LAX', 'Los Angeles International Airport', 'Los Angeles', 'US', 33.9425361, -118.4080744, 128, 18000, 12.5),
('KORD', 'ORD', 'O''Hare International Airport', 'Chicago', 'US', 41.9741389, -87.9067222, 672, 18000, -3.0),
('KSFO', 'SFO', 'San Francisco International Airport', 'San Francisco', 'US', 37.6188889, -122.3750000, 13, 18000, 13.5),
('KATL', 'ATL', 'Hartsfield-Jackson Atlanta International Airport', 'Atlanta', 'US', 33.6366996, -84.4278639, 1026, 18000, -5.0),
('EGLL', 'LHR', 'London Heathrow Airport', 'London', 'GB', 51.4700223, -0.4542955, 83, 6000, -2.0),
('LFPG', 'CDG', 'Paris Charles de Gaulle Airport', 'Paris', 'FR', 49.0096906, 2.5479245, 392, 5000, -1.5),
('EDDF', 'FRA', 'Frankfurt Airport', 'Frankfurt', 'DE', 50.0379, 8.5622, 364, 5000, 1.0),
('RJTT', 'HND', 'Tokyo Haneda Airport', 'Tokyo', 'JP', 35.5493932, 139.7798386, 35, 14000, -7.5),
('VHHH', 'HKG', 'Hong Kong International Airport', 'Hong Kong', 'HK', 22.3080, 113.9185, 28, 11000, -2.0)
ON CONFLICT (icao_code) DO NOTHING;

-- ============================================================================
-- RUNWAYS
-- ============================================================================
-- Using "runway_identifier" NOT "designator"
INSERT INTO runways (airport_id, runway_identifier, heading_true, heading_magnetic, length_ft, width_ft, surface_type, ils_frequency, ils_course) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '04L', 40, 53, 12079, 200, 'asphalt', 110.90, 44),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '22R', 220, 233, 12079, 200, 'asphalt', 111.55, 224),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '04R', 40, 53, 8400, 200, 'asphalt', 109.50, 44),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '22L', 220, 233, 8400, 200, 'asphalt', NULL, NULL),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '13L', 130, 143, 10000, 150, 'asphalt', 111.50, 134),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '31R', 310, 323, 10000, 150, 'asphalt', 108.90, 314),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '06L', 60, 73, 8925, 150, 'asphalt', 111.70, 69),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '24R', 240, 253, 8925, 150, 'asphalt', 111.55, 249),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '06R', 60, 73, 10285, 150, 'asphalt', NULL, NULL),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '24L', 240, 253, 10285, 150, 'asphalt', 108.50, 249),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '07L', 70, 83, 12091, 150, 'asphalt', 110.70, 79),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '25R', 250, 263, 12091, 150, 'asphalt', 109.90, 259),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '09L', 90, 92, 12802, 164, 'asphalt', 110.30, 92),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '27R', 270, 272, 12802, 164, 'asphalt', 109.50, 272),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '09R', 90, 92, 12008, 164, 'asphalt', 109.30, 92),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '27L', 270, 272, 12008, 164, 'asphalt', 111.50, 272),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '08L', 80, 82, 13829, 197, 'asphalt', 110.30, 77),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '26R', 260, 262, 13829, 197, 'asphalt', 111.10, 257),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '08R', 80, 82, 8858, 148, 'asphalt', 111.55, 77),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '26L', 260, 262, 8858, 148, 'asphalt', 108.35, 257),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '09L', 90, 92, 13451, 197, 'asphalt', 109.75, 87),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '27R', 270, 272, 13451, 197, 'asphalt', 110.90, 267)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- SIDs
-- ============================================================================
INSERT INTO sids (airport_id, sid_name, runway_identifier, route_data) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'DEEZZ5', '04L', 
 '{"waypoints": [{"ident": "SKORR", "lat": 40.63, "lon": -73.90}, {"ident": "DEEZZ", "lat": 40.55, "lon": -74.05}], "constraints": {"SKORR": {"min": 2000}, "DEEZZ": {"min": 4000}}, "description": "DEEZZ FIVE Departure"}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'PARKE3', '13L', 
 '{"waypoints": [{"ident": "MANHA", "lat": 40.72, "lon": -73.88}, {"ident": "PARKE", "lat": 40.85, "lon": -73.65}], "constraints": {"MANHA": {"min": 1500}, "PARKE": {"min": 6000}}, "description": "PARKE THREE Departure"}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'WOBUN3G', '09L',
 '{"waypoints": [{"ident": "BPK", "lat": 51.75, "lon": -0.10}, {"ident": "WOBUN", "lat": 51.95, "lon": -0.55}], "constraints": {"BPK": {"min": 4000}, "WOBUN": {"min": 6000}}, "description": "WOBUN THREE GOLF Departure"}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), 'ORCKA2', '06L',
 '{"waypoints": [{"ident": "DAISY", "lat": 33.85, "lon": -118.25}, {"ident": "ORCKA", "lat": 33.70, "lon": -118.00}], "constraints": {"DAISY": {"min": 2500}, "ORCKA": {"min": 8000}}, "description": "ORCKA TWO Departure"}'::jsonb)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- STARs
-- ============================================================================
INSERT INTO stars (airport_id, star_name, runway_identifier, route_data) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'LENDY6', '04L',
 '{"waypoints": [{"ident": "LENDY", "lat": 40.95, "lon": -74.15}, {"ident": "RNGRR", "lat": 40.80, "lon": -73.95}], "constraints": {"LENDY": {"max": 12000}}, "description": "LENDY SIX Arrival"}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'LOGAN1A', '09L',
 '{"waypoints": [{"ident": "LOGAN", "lat": 51.75, "lon": -0.95}, {"ident": "TIMBA", "lat": 51.62, "lon": -0.55}], "constraints": {"LOGAN": {"max": 13000}}, "description": "LOGAN ONE ALPHA Arrival"}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), 'RIIVR2', '24R',
 '{"waypoints": [{"ident": "RIIVR", "lat": 34.10, "lon": -118.05}, {"ident": "BAYST", "lat": 33.95, "lon": -118.25}], "constraints": {"RIIVR": {"max": 12000}}, "description": "RIIVR TWO Arrival"}'::jsonb)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- APPROACHES
-- ============================================================================
INSERT INTO approaches (airport_id, runway_identifier, approach_type, approach_name, category, minima_data, procedure_data) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '04L', 'ILS', 'ILS RWY 04L', 'CAT_IIIA', 
 '{"da": 0, "min_vis": 300}'::jsonb, 
 '{"final_course": 44, "glideslope": 3.0, "waypoints": [{"ident": "ASALT", "alt": 2000}]}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '27L', 'ILS', 'ILS Z RWY 27L', 'CAT_IIIB', 
 '{"da": 0, "min_vis": 75}'::jsonb, 
 '{"final_course": 272, "glideslope": 3.0, "waypoints": [{"ident": "OCK", "alt": 3000}]}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '24R', 'ILS', 'ILS RWY 24R', 'CAT_IIIB', 
 '{"da": 0, "min_vis": 150}'::jsonb, 
 '{"final_course": 249, "glideslope": 3.0, "waypoints": [{"ident": "LIMMA", "alt": 3000}]}'::jsonb)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- NAVAIDS
-- ============================================================================
INSERT INTO navigation_database (navaid_identifier, navaid_type, latitude, longitude, frequency, elevation_ft) VALUES
('JFK', 'vor', 40.6398, -73.7789, 115.90, 13),
('LGA', 'vor', 40.7772, -73.8726, 113.10, 22),
('LAX', 'vor', 33.9425, -118.4081, 113.60, 128),
('SFO', 'vor', 37.6189, -122.3750, 115.80, 13),
('BPK', 'vor', 51.7486, -0.1061, 117.50, 342),
('LAM', 'vor', 51.4722, 0.0833, 113.60, 420),
('DEEZZ', 'fix', 40.5500, -74.0500, NULL, NULL),
('SKORR', 'fix', 40.6300, -73.9000, NULL, NULL),
('LENDY', 'fix', 40.9500, -74.1500, NULL, NULL),
('BIGGIN', 'fix', 51.3300, 0.0300, NULL, NULL),
('RIIVR', 'fix', 34.1000, -118.0500, NULL, NULL)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- COMPANY ROUTES
-- ============================================================================
INSERT INTO company_routes (route_name, departure_airport_id, arrival_airport_id, route_data, cruise_altitude, estimated_time) VALUES
('JFKLAX1', 
 (SELECT id FROM airports WHERE icao_code = 'KJFK'),
 (SELECT id FROM airports WHERE icao_code = 'KLAX'),
 '{"waypoints": [{"ident": "SKORR"}, {"ident": "J60"}, {"ident": "RIIVR"}], "cost_index": 50}'::jsonb,
 39000, 330),
('JFKLHR1',
 (SELECT id FROM airports WHERE icao_code = 'KJFK'),
 (SELECT id FROM airports WHERE icao_code = 'EGLL'),
 '{"waypoints": [{"ident": "DEEZZ"}, {"ident": "NAT-A"}, {"ident": "LOGAN"}], "cost_index": 60}'::jsonb,
 35000, 420)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- CHECKLISTS & ITEMS
-- ============================================================================

INSERT INTO checklists (is_active, checklist_name, checklist_type, phase) VALUES
(true, 'COCKPIT PREPARATION', 'normal', 'preflight'),
(true, 'BEFORE START', 'normal', 'preflight'),
(true, 'ENGINE START', 'normal', 'engine_start')
ON CONFLICT DO NOTHING;

INSERT INTO checklist_items (checklist_id, item_order, item_text, response_text, is_critical, verification_type) VALUES
((SELECT id FROM checklists WHERE checklist_name = 'COCKPIT PREPARATION'), 1, 'PARKING BRAKE', 'ON', false, 'visual'),
((SELECT id FROM checklists WHERE checklist_name = 'COCKPIT PREPARATION'), 2, 'ADIRS', 'NAV', true, 'action'),
((SELECT id FROM checklists WHERE checklist_name = 'BEFORE START'), 1, 'PARKING BRAKE', 'ON', false, 'visual'),
((SELECT id FROM checklists WHERE checklist_name = 'ENGINE START'), 1, 'ENGINE MODE SELECTOR', 'IGN/START', true, 'action')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- ACHIEVEMENTS
-- ============================================================================
INSERT INTO achievements (achievement_name, description, criteria, points) VALUES
('FIRST_FLIGHT', 'Complete your first training session', '{"sessions": 1}'::jsonb, 10),
('FLIGHT_PLANNER', 'Create 10 flight plans', '{"plans": 10}'::jsonb, 25),
('PERFECT_APPROACH', '100% accuracy approach', '{"accuracy": 100}'::jsonb, 50)
ON CONFLICT (achievement_name) DO NOTHING;

-- ============================================================================
-- WEATHER (Sample)
-- ============================================================================
INSERT INTO weather_reports (airport_id, report_type, raw_text, observation_time, wind_direction, wind_speed, visibility_sm, temperature_c, dewpoint_c, altimeter_inhg) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'METAR', 'KJFK 131256Z 31015KT 10SM 22/12 A3002', NOW(), 310, 15, 10.0, 22, 12, 30.02),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'METAR', 'EGLL 131250Z 27012KT 9999 18/10 Q1022', NOW(), 270, 12, 6.2, 18, 10, 30.18)
ON CONFLICT DO NOTHING;
-- ============================================================================
-- FMS Trainer Dashboard - Comprehensive Row Level Security Policies
-- Version 2.0 - Complete RLS Implementation
-- ============================================================================
-- This migration implements full Row Level Security across all tables
-- to address the 48 security vulnerabilities detected by Supabase
-- ============================================================================

-- ============================================================================
-- ENABLE RLS ON ALL USER-DATA TABLES
-- ============================================================================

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
ALTER TABLE instructor_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_logs ENABLE ROW LEVEL SECURITY;

-- Enable RLS on reference data tables (read-only for most)
ALTER TABLE airports ENABLE ROW LEVEL SECURITY;
ALTER TABLE runways ENABLE ROW LEVEL SECURITY;
ALTER TABLE sids ENABLE ROW LEVEL SECURITY;
ALTER TABLE stars ENABLE ROW LEVEL SECURITY;
ALTER TABLE approaches ENABLE ROW LEVEL SECURITY;
ALTER TABLE airways ENABLE ROW LEVEL SECURITY;
ALTER TABLE navigation_database ENABLE ROW LEVEL SECURITY;
ALTER TABLE weather_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE winds_aloft ENABLE ROW LEVEL SECURITY;
ALTER TABLE checklists ENABLE ROW LEVEL SECURITY;
ALTER TABLE checklist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE scenarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE aircraft_configurations ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- DROP EXISTING POLICIES (Clean slate)
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS "Users can manage own sessions" ON training_sessions;
DROP POLICY IF EXISTS "Users can manage own flight plans" ON flight_plans;
DROP POLICY IF EXISTS "Users can manage own tutorial progress" ON tutorial_progress;
DROP POLICY IF EXISTS "Users can read own exam results" ON exam_results;
DROP POLICY IF EXISTS "Anyone can read airports" ON airports;
DROP POLICY IF EXISTS "Anyone can read runways" ON runways;
DROP POLICY IF EXISTS "Anyone can read sids" ON sids;
DROP POLICY IF EXISTS "Anyone can read stars" ON stars;
DROP POLICY IF EXISTS "Anyone can read approaches" ON approaches;
DROP POLICY IF EXISTS "Anyone can read airways" ON airways;
DROP POLICY IF EXISTS "Anyone can read navaids" ON navigation_database;
DROP POLICY IF EXISTS "Anyone can read weather" ON weather_reports;
DROP POLICY IF EXISTS "Anyone can read winds" ON winds_aloft;
DROP POLICY IF EXISTS "Anyone can read checklists" ON checklists;
DROP POLICY IF EXISTS "Anyone can read checklist items" ON checklist_items;
DROP POLICY IF EXISTS "Anyone can read scenarios" ON scenarios;
DROP POLICY IF EXISTS "Anyone can read aircraft configs" ON aircraft_configurations;
DROP POLICY IF EXISTS "Anyone can read achievements" ON achievements;

-- ============================================================================
-- HELPER FUNCTIONS FOR RLS
-- ============================================================================

-- Check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM users 
    WHERE id = auth.uid() 
    AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user is instructor
CREATE OR REPLACE FUNCTION is_instructor()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM users 
    WHERE id = auth.uid() 
    AND role IN ('instructor', 'admin')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user is instructor for specific student
CREATE OR REPLACE FUNCTION is_instructor_for_student(student_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM instructor_assignments
    WHERE instructor_id = auth.uid()
    AND student_id = $1
    AND status = 'active'
  ) OR is_admin();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- USERS TABLE POLICIES
-- ============================================================================

-- Users can read their own profile
CREATE POLICY "users_select_own"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile (except role)
CREATE POLICY "users_update_own"
  ON users FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id 
    AND (role = (SELECT role FROM users WHERE id = auth.uid()))
  );

-- Instructors can read their students' profiles
CREATE POLICY "instructors_select_students"
  ON users FOR SELECT
  USING (
    is_instructor() 
    AND EXISTS (
      SELECT 1 FROM instructor_assignments
      WHERE instructor_id = auth.uid()
      AND student_id = users.id
      AND status = 'active'
    )
  );

-- Admins can read all users
CREATE POLICY "admins_select_all_users"
  ON users FOR SELECT
  USING (is_admin());

-- Admins can update any user
CREATE POLICY "admins_update_users"
  ON users FOR UPDATE
  USING (is_admin());

-- Admins can insert users
CREATE POLICY "admins_insert_users"
  ON users FOR INSERT
  WITH CHECK (is_admin());

-- ============================================================================
-- TRAINING SESSIONS POLICIES
-- ============================================================================

-- Users can manage their own sessions
CREATE POLICY "sessions_crud_own"
  ON training_sessions FOR ALL
  USING (auth.uid() = user_id);

-- Instructors can read sessions of their assigned students
CREATE POLICY "instructors_read_student_sessions"
  ON training_sessions FOR SELECT
  USING (is_instructor_for_student(user_id));

-- Instructors can update sessions of their students (for notes)
CREATE POLICY "instructors_update_student_sessions"
  ON training_sessions FOR UPDATE
  USING (is_instructor_for_student(user_id))
  WITH CHECK (is_instructor_for_student(user_id));

-- ============================================================================
-- FLIGHT PLANS POLICIES
-- ============================================================================

-- Users can manage their own flight plans
CREATE POLICY "flight_plans_crud_own"
  ON flight_plans FOR ALL
  USING (auth.uid() = user_id);

-- Users can read public template flight plans
CREATE POLICY "flight_plans_read_templates"
  ON flight_plans FOR SELECT
  USING (is_template = true);

-- Instructors can read students' flight plans
CREATE POLICY "instructors_read_student_flight_plans"
  ON flight_plans FOR SELECT
  USING (is_instructor_for_student(user_id));

-- ============================================================================
-- TUTORIAL PROGRESS POLICIES
-- ============================================================================

-- Users can manage their own tutorial progress
CREATE POLICY "tutorial_progress_crud_own"
  ON tutorial_progress FOR ALL
  USING (auth.uid() = user_id);

-- Instructors can read students' tutorial progress
CREATE POLICY "instructors_read_student_tutorial"
  ON tutorial_progress FOR SELECT
  USING (is_instructor_for_student(user_id));

-- ============================================================================
-- EXAM RESULTS POLICIES
-- ============================================================================

-- Users can read their own exam results
CREATE POLICY "exam_results_select_own"
  ON exam_results FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own exam results
CREATE POLICY "exam_results_insert_own"
  ON exam_results FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Instructors can read students' exam results
CREATE POLICY "instructors_read_student_exams"
  ON exam_results FOR SELECT
  USING (is_instructor_for_student(user_id));

-- Instructors can update (review) students' exam results
CREATE POLICY "instructors_review_student_exams"
  ON exam_results FOR UPDATE
  USING (is_instructor_for_student(user_id) OR is_admin())
  WITH CHECK (is_instructor_for_student(user_id) OR is_admin());

-- ============================================================================
-- SESSION CHECKLIST PROGRESS POLICIES
-- ============================================================================

-- Users can manage checklist progress for their own sessions
CREATE POLICY "checklist_progress_crud_own"
  ON session_checklist_progress FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM training_sessions
      WHERE training_sessions.id = session_id
      AND training_sessions.user_id = auth.uid()
    )
  );

-- Instructors can read checklist progress for student sessions
CREATE POLICY "instructors_read_student_progress"
  ON session_checklist_progress FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM training_sessions
      WHERE training_sessions.id = session_id
      AND is_instructor_for_student(training_sessions.user_id)
    )
  );

-- ============================================================================
-- COMPANY ROUTES POLICIES
-- ============================================================================

-- Everyone can read public company routes
CREATE POLICY "company_routes_read_public"
  ON company_routes FOR SELECT
  USING (is_public = true);

-- Users can read their own private routes
CREATE POLICY "company_routes_select_own"
  ON company_routes FOR SELECT
  USING (auth.uid() = created_by);

-- Users can create routes
CREATE POLICY "company_routes_insert"
  ON company_routes FOR INSERT
  WITH CHECK (auth.uid() = created_by);

-- Users can update/delete their own routes
CREATE POLICY "company_ro utes_update_own"
  ON company_routes FOR UPDATE
  USING (auth.uid() = created_by);

CREATE POLICY "company_routes_delete_own"
  ON company_routes FOR DELETE
  USING (auth.uid() = created_by);

-- Admins can manage all routes
CREATE POLICY "admins_manage_routes"
  ON company_routes FOR ALL
  USING (is_admin());

-- ============================================================================
-- SESSION REVIEWS POLICIES
-- ============================================================================

-- Instructors can create reviews for their students' sessions
CREATE POLICY "instructors_insert_reviews"
  ON session_reviews FOR INSERT
  WITH CHECK (
    auth.uid() = instructor_id
    AND EXISTS (
      SELECT 1 FROM training_sessions ts
      WHERE ts.id = session_id
      AND is_instructor_for_student(ts.user_id)
    )
  );

-- Instructors and students can read reviews
CREATE POLICY "reviews_read_relevant"
  ON session_reviews FOR SELECT
  USING (
    auth.uid() = instructor_id
    OR EXISTS (
      SELECT 1 FROM training_sessions ts
      WHERE ts.id = session_id
      AND ts.user_id = auth.uid()
    )
  );

-- Instructors can update their own reviews
CREATE POLICY "instructors_update_reviews"
  ON session_reviews FOR UPDATE
  USING (auth.uid() = instructor_id);

-- ============================================================================
-- USER ACHIEVEMENTS POLICIES
-- ============================================================================

-- Users can read their own achievements
CREATE POLICY "achievements_select_own"
  ON user_achievements FOR SELECT
  USING (auth.uid() = user_id);

-- System can insert achievements (via backend)
CREATE POLICY "achievements_insert"
  ON user_achievements FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Instructors can read students' achievements
CREATE POLICY "instructors_read_student_achievements"
  ON user_achievements FOR SELECT
  USING (is_instructor_for_student(user_id));

-- ============================================================================
-- PERFORMANCE METRICS POLICIES
-- ============================================================================

-- Users can read their own metrics
CREATE POLICY "metrics_select_own"
  ON performance_metrics FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own metrics
CREATE POLICY "metrics_insert_own"
  ON performance_metrics FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Instructors can read students' metrics
CREATE POLICY "instructors_read_student_metrics"
  ON performance_metrics FOR SELECT
  USING (is_instructor_for_student(user_id));

-- ============================================================================
-- INSTRUCTOR ASSIGNMENTS POLICIES
-- ============================================================================

-- Instructors can read their assignments
CREATE POLICY "instructors_read_assignments"
  ON instructor_assignments FOR SELECT
  USING (auth.uid() = instructor_id);

-- Students can read their assignments
CREATE POLICY "students_read_assignments"
  ON instructor_assignments FOR SELECT
  USING (auth.uid() = student_id);

-- Admins can manage all assignments
CREATE POLICY "admins_manage_assignments"
  ON instructor_assignments FOR ALL
  USING (is_admin());

-- ============================================================================
-- SYSTEM LOGS POLICIES
-- ============================================================================

-- Users can read their own logs
CREATE POLICY "logs_read_own"
  ON system_logs FOR SELECT
  USING (auth.uid() = user_id);

-- Admins can read all logs
CREATE POLICY "admins_read_all_logs"
  ON system_logs FOR SELECT
  USING (is_admin());

-- System can insert logs
CREATE POLICY "logs_insert"
  ON system_logs FOR INSERT
  WITH CHECK (true);

-- ============================================================================
-- REFERENCE DATA POLICIES (Read-only for authenticated users)
-- ============================================================================

-- Airports
CREATE POLICY "airports_read_active"
  ON airports FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_active = true);

CREATE POLICY "admins_manage_airports"
  ON airports FOR ALL
  USING (is_admin());

-- Runways
CREATE POLICY "runways_read_active"
  ON runways FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_active = true);

CREATE POLICY "admins_manage_runways"
  ON runways FOR ALL
  USING (is_admin());

-- SIDs
CREATE POLICY "sids_read_active"
  ON sids FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_active = true);

CREATE POLICY "admins_manage_sids"
  ON sids FOR ALL
  USING (is_admin());

-- STARs
CREATE POLICY "stars_read_active"
  ON stars FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_active = true);

CREATE POLICY "admins_manage_stars"
  ON stars FOR ALL
  USING (is_admin());

-- Approaches
CREATE POLICY "approaches_read_active"
  ON approaches FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_active = true);

CREATE POLICY "admins_manage_approaches"
  ON approaches FOR ALL
  USING (is_admin());

-- Airways
CREATE POLICY "airways_read_active"
  ON airways FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_active = true);

CREATE POLICY "admins_manage_airways"
  ON airways FOR ALL
  USING (is_admin());

-- Navigation Database (Navaids)
CREATE POLICY "navaids_read_active"
  ON navigation_database FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_active = true);

CREATE POLICY "admins_manage_navaids"
  ON navigation_database FOR ALL
  USING (is_admin());

-- Weather Reports (public read for authenticated users)
CREATE POLICY "weather_read"
  ON weather_reports FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "admins_manage_weather"
  ON weather_reports FOR ALL
  USING (is_admin());

-- Winds Aloft
CREATE POLICY "winds_read"
  ON winds_aloft FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "admins_manage_winds"
  ON winds_aloft FOR ALL
  USING (is_admin());

-- Checklists
CREATE POLICY "checklists_read"
  ON checklists FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "admins_manage_checklists"
  ON checklists FOR ALL
  USING (is_admin());

-- Checklist Items
CREATE POLICY "checklist_items_read"
  ON checklist_items FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "admins_manage_checklist_items"
  ON checklist_items FOR ALL
  USING (is_admin());

-- Scenarios
CREATE POLICY "scenarios_read_published"
  ON scenarios FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_published = true);

-- Instructors can read all scenarios
CREATE POLICY "instructors_read_all_scenarios"
  ON scenarios FOR SELECT
  USING (is_instructor());

CREATE POLICY "admins_manage_scenarios"
  ON scenarios FOR ALL
  USING (is_admin());

-- Aircraft Configurations
CREATE POLICY "aircraft_configs_read_available"
  ON aircraft_configurations FOR SELECT
  USING (auth.uid() IS NOT NULL AND is_available = true);

CREATE POLICY "admins_manage_aircraft"
  ON aircraft_configurations FOR ALL
  USING (is_admin());

-- Achievements (catalog)
CREATE POLICY "achievements_read_catalog"
  ON achievements FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "admins_manage_achievement_catalog"
  ON achievements FOR ALL
  USING (is_admin());

-- ============================================================================
-- GRANT NECESSARY PERMISSIONS
-- ============================================================================

-- Grant usage on schema
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Grant execute on functions
GRANT EXECUTE ON FUNCTION is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION is_instructor() TO authenticated;
GRANT EXECUTE ON FUNCTION is_instructor_for_student(UUID) TO authenticated;

-- ============================================================================
-- SECURITY COMMENTS
-- ============================================================================

COMMENT ON FUNCTION is_admin IS 'Helper function to check if current user is admin';
COMMENT ON FUNCTION is_instructor IS 'Helper function to check if current user is instructor or admin';
COMMENT ON FUNCTION is_instructor_for_student IS 'Helper function to check if current user is assigned instructor for specific student';

-- ============================================================================
-- VERIFICATION QUERIES (Run these to verify RLS is working)
-- ============================================================================

-- To verify RLS is enabled on all tables:
-- SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;

-- To verify policies exist:
-- SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
-- FROM pg_policies WHERE schemaname = 'public' ORDER BY tablename, policyname;

-- ============================================================================
-- COMPLETE
-- ============================================================================
-- This migration implements comprehensive RLS across ALL 26 tables
-- Security model:
-- - Users can only access their own data
-- - Instructors can access their assigned students' data
-- - Admins have full access
-- - Reference data (airports, navaids, etc.) is read-only for authenticated users
-- - All policies are explicit - no data leakage
-- ============================================================================
