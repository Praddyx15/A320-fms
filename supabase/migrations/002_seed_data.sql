-- ============================================================================
-- FMS Trainer Dashboard - Seed Data
-- Sample Navigation Data for Testing
-- ============================================================================

-- ============================================================================
-- AIRPORTS (10 Major International Airports)
-- ============================================================================

INSERT INTO airports (icao_code, iata_code, name, city, country, latitude, longitude, elevation_ft, transition_altitude, timezone, magnetic_variation) VALUES
-- North America
('KJFK', 'JFK', 'John F. Kennedy International Airport', 'New York', 'US', 40.6398066, -73.7789256, 13, 18000, 'America/New_York', -13.0),
('KLAX', 'LAX', 'Los Angeles International Airport', 'Los Angeles', 'US', 33.9425361, -118.4080744, 128, 18000, 'America/Los_Angeles', 12.5),
('KORD', 'ORD', 'O''Hare International Airport', 'Chicago', 'US', 41.9741389, -87.9067222, 672, 18000, 'America/Chicago', -3.0),
('KSFO', 'SFO', 'San Francisco International Airport', 'San Francisco', 'US', 37.6188889, -122.3750000, 13, 18000, 'America/Los_Angeles', 13.5),
('KATL', 'ATL', 'Hartsfield-Jackson Atlanta International Airport', 'Atlanta', 'US', 33.6366996, -84.4278639, 1026, 18000, 'America/New_York', -5.0),

-- Europe
('EGLL', 'LHR', 'London Heathrow Airport', 'London', 'GB', 51.4700223, -0.4542955, 83, 6000, 'Europe/London', -2.0),
('LFPG', 'CDG', 'Paris Charles de Gaulle Airport', 'Paris', 'FR', 49.0096906, 2.5479245, 392, 5000, 'Europe/Paris', -1.5),
('EDDF', 'FRA', 'Frankfurt Airport', 'Frankfurt', 'DE', 50.0379, 8.5622, 364, 5000, 'Europe/Berlin', 1.0),

-- Asia
('RJTT', 'HND', 'Tokyo Haneda Airport', 'Tokyo', 'JP', 35.5493932, 139.7798386, 35, 14000, 'Asia/Tokyo', -7.5),
('VHHH', 'HKG', 'Hong Kong International Airport', 'Hong Kong', 'HK', 22.3080, 113.9185, 28, 11000, 'Asia/Hong_Kong', -2.0)
ON CONFLICT (icao_code) DO NOTHING;

-- ============================================================================
-- RUNWAYS
-- ============================================================================

-- KJFK Runways
INSERT INTO runways (airport_id, designator, heading_true, heading_magnetic, length_ft, width_ft, surface, ils_frequency, ils_course, ils_category) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '04L', 40, 53, 12079, 200, 'asphalt', '110.90', 44, 'CAT_IIIA'),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '22R', 220, 233, 12079, 200, 'asphalt', '111.55', 224, 'CAT_IIIB'),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '04R', 40, 53, 8400, 200, 'asphalt', '109.50', 44, 'CAT_I'),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '22L', 220, 233, 8400, 200, 'asphalt', NULL, NULL, NULL),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '13L', 130, 143, 10000, 150, 'asphalt', '111.50', 134, 'CAT_II'),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), '31R', 310, 323, 10000, 150, 'asphalt', '108.90', 314, 'CAT_I')
ON CONFLICT (airport_id, designator) DO NOTHING;

-- KLAX Runways
INSERT INTO runways (airport_id, designator, heading_true, heading_magnetic, length_ft, width_ft, surface, ils_frequency, ils_course, ils_category) VALUES
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '06L', 60, 73, 8925, 150, 'asphalt', '111.70', 69, 'CAT_I'),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '24R', 240, 253, 8925, 150, 'asphalt', '111.55', 249, 'CAT_IIIB'),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '06R', 60, 73, 10285, 150, 'asphalt', NULL, NULL, NULL),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '24L', 240, 253, 10285, 150, 'asphalt', '108.50', 249, 'CAT_IIIA'),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '07L', 70, 83, 12091, 150, 'asphalt', '110.70', 79, 'CAT_II'),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), '25R', 250, 263, 12091, 150, 'asphalt', '109.90', 259, 'CAT_IIIA')
ON CONFLICT (airport_id, designator) DO NOTHING;

-- EGLL Runways
INSERT INTO runways (airport_id, designator, heading_true, heading_magnetic, length_ft, width_ft, surface, ils_frequency, ils_course, ils_category) VALUES
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '09L', 90, 92, 12802, 164, 'asphalt', '110.30', 92, 'CAT_IIIB'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '27R', 270, 272, 12802, 164, 'asphalt', '109.50', 272, 'CAT_IIIB'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '09R', 90, 92, 12008, 164, 'asphalt', '109.30', 92, 'CAT_IIIB'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), '27L', 270, 272, 12008, 164, 'asphalt', '111.50', 272, 'CAT_IIIB')
ON CONFLICT (airport_id, designator) DO NOTHING;

-- LFPG Runways
INSERT INTO runways (airport_id, designator, heading_true, heading_magnetic, length_ft, width_ft, surface, ils_frequency, ils_course, ils_category) VALUES
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '08L', 80, 82, 13829, 197, 'asphalt', '110.30', 77, 'CAT_IIIB'),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '26R', 260, 262, 13829, 197, 'asphalt', '111.10', 257, 'CAT_IIIB'),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '08R', 80, 82, 8858, 148, 'asphalt', '111.55', 77, 'CAT_II'),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '26L', 260, 262, 8858, 148, 'asphalt', '108.35', 257, 'CAT_I'),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '09L', 90, 92, 13451, 197, 'asphalt', '109.75', 87, 'CAT_IIIB'),
((SELECT id FROM airports WHERE icao_code = 'LFPG'), '27R', 270, 272, 13451, 197, 'asphalt', '110.90', 267, 'CAT_IIIB')
ON CONFLICT (airport_id, designator) DO NOTHING;

-- ============================================================================
-- SIDs (Standard Instrument Departures)
-- ============================================================================

-- KJFK SIDs
INSERT INTO sids (airport_id, name, runway_designators, waypoints, altitude_constraints, description) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'DEEZZ5', ARRAY['04L', '04R'], 
 '[{"ident": "SKORR", "lat": 40.63, "lon": -73.90}, {"ident": "DEEZZ", "lat": 40.55, "lon": -74.05}]'::jsonb,
 '{"SKORR": {"min": 2000}, "DEEZZ": {"min": 4000}}'::jsonb,
 'DEEZZ FIVE Departure'),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'PARKE3', ARRAY['13L', '13R'], 
 '[{"ident": "MANHA", "lat": 40.72, "lon": -73.88}, {"ident": "PARKE", "lat": 40.85, "lon": -73.65}]'::jsonb,
 '{"MANHA": {"min": 1500}, "PARKE": {"min": 6000}}'::jsonb,
 'PARKE THREE Departure'),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'BETTE4', ARRAY['22L', '22R'],
 '[{"ident": "HARTY", "lat": 40.50, "lon": -73.85}, {"ident": "BETTE", "lat": 40.35, "lon": -74.10}]'::jsonb,
 '{"HARTY": {"min": 2000}, "BETTE": {"min": 5000}}'::jsonb,
 'BETTE FOUR Departure')
ON CONFLICT (airport_id, name) DO NOTHING;

-- EGLL SIDs
INSERT INTO sids (airport_id, name, runway_designators, waypoints, altitude_constraints, description) VALUES
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'WOBUN3G', ARRAY['09L', '09R'],
 '[{"ident": "BPK", "lat": 51.75, "lon": -0.10}, {"ident": "WOBUN", "lat": 51.95, "lon": -0.55}]'::jsonb,
 '{"BPK": {"min": 4000}, "WOBUN": {"min": 6000}}'::jsonb,
 'WOBUN THREE GOLF Departure'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'MAXIT1G', ARRAY['09L', '09R'],
 '[{"ident": "DET", "lat": 51.30, "lon": 0.60}, {"ident": "MAXIT", "lat": 51.20, "lon": 1.15}]'::jsonb,
 '{"DET": {"min": 4000}, "MAXIT": {"min": 6000}}'::jsonb,
 'MAXIT ONE GOLF Departure'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'UMLAT1F', ARRAY['27L', '27R'],
 '[{"ident": "CPT", "lat": 51.50, "lon": -0.95}, {"ident": "UMLAT", "lat": 51.42, "lon": -1.25}]'::jsonb,
 '{"CPT": {"min": 4000}, "UMLAT": {"min": 6000}}'::jsonb,
 'UMLAT ONE FOXTROT Departure')
ON CONFLICT (airport_id, name) DO NOTHING;

-- KLAX SIDs
INSERT INTO sids (airport_id, name, runway_designators, waypoints, altitude_constraints, description) VALUES
((SELECT id FROM airports WHERE icao_code = 'KLAX'), 'ORCKA2', ARRAY['06L', '06R', '07L'],
 '[{"ident": "DAISY", "lat": 33.85, "lon": -118.25}, {"ident": "ORCKA", "lat": 33.70, "lon": -118.00}]'::jsonb,
 '{"DAISY": {"min": 2500}, "ORCKA": {"min": 8000}}'::jsonb,
 'ORCKA TWO Departure'),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), 'LAXX2', ARRAY['24L', '24R', '25R'],
 '[{"ident": "CLIFY", "lat": 33.80, "lon": -118.60}, {"ident": "LAXX", "lat": 33.65, "lon": -118.85}]'::jsonb,
 '{"CLIFY": {"min": 3000}, "LAXX": {"min": 7000}}'::jsonb,
 'LAXX TWO Departure')
ON CONFLICT (airport_id, name) DO NOTHING;

-- ============================================================================
-- STARs (Standard Terminal Arrival Routes)
-- ============================================================================

-- KJFK STARs
INSERT INTO stars (airport_id, name, runway_designators, waypoints, altitude_constraints, description) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'LENDY6', ARRAY['04L', '04R', '13L', '13R'],
 '[{"ident": "LENDY", "lat": 40.95, "lon": -74.15}, {"ident": "RNGRR", "lat": 40.80, "lon": -73.95}, {"ident": "CATOD", "lat": 40.70, "lon": -73.85}]'::jsonb,
 '{"LENDY": {"max": 12000}, "RNGRR": {"max": 8000}, "CATOD": {"max": 4000}}'::jsonb,
 'LENDY SIX Arrival'),
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'CAMRN4', ARRAY['22L', '22R', '31L', '31R'],
 '[{"ident": "CAMRN", "lat": 40.20, "lon": -74.30}, {"ident": "ROBER", "lat": 40.35, "lon": -74.10}, {"ident": "ZACHS", "lat": 40.50, "lon": -73.95}]'::jsonb,
 '{"CAMRN": {"max": 15000}, "ROBER": {"max": 10000}, "ZACHS": {"max": 6000}}'::jsonb,
 'CAMRN FOUR Arrival')
ON CONFLICT (airport_id, name) DO NOTHING;

-- EGLL STARs
INSERT INTO stars (airport_id, name, runway_designators, waypoints, altitude_constraints, description) VALUES
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'LOGAN1A', ARRAY['09L', '09R'],
 '[{"ident": "LOGAN", "lat": 51.75, "lon": -0.95}, {"ident": "TIMBA", "lat": 51.62, "lon": -0.55}, {"ident": "BNN", "lat": 51.55, "lon": -0.35}]'::jsonb,
 '{"LOGAN": {"max": 13000}, "TIMBA": {"max": 9000}, "BNN": {"max": 5000}}'::jsonb,
 'LOGAN ONE ALPHA Arrival'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'BIGGIN1Z', ARRAY['27L', '27R'],
 '[{"ident": "BIGGIN", "lat": 51.33, "lon": 0.03}, {"ident": "LAM", "lat": 51.47, "lon": 0.08}, {"ident": "OCK", "lat": 51.30, "lon": -0.45}]'::jsonb,
 '{"BIGGIN": {"max": 14000}, "LAM": {"max": 8000}, "OCK": {"max": 4000}}'::jsonb,
 'BIGGIN ONE ZULU Arrival'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'WOBUN2A', ARRAY['09L', '09R'],
 '[{"ident": "WOBUN", "lat": 51.95, "lon": -0.55}, {"ident": "BPK", "lat": 51.75, "lon": -0.10}]'::jsonb,
 '{"WOBUN": {"max": 16000}, "BPK": {"max": 7000}}'::jsonb,
 'WOBUN TWO ALPHA Arrival')
ON CONFLICT (airport_id, name) DO NOTHING;

-- KLAX STARs
INSERT INTO stars (airport_id, name, runway_designators, waypoints, altitude_constraints, description) VALUES
((SELECT id FROM airports WHERE icao_code = 'KLAX'), 'RIIVR2', ARRAY['24L', '24R', '25R'],
 '[{"ident": "RIIVR", "lat": 34.10, "lon": -118.05}, {"ident": "BAYST", "lat": 33.95, "lon": -118.25}, {"ident": "GAVIN", "lat": 33.85, "lon": -118.40}]'::jsonb,
 '{"RIIVR": {"max": 12000}, "BAYST": {"max": 8000}, "GAVIN": {"max": 4000}}'::jsonb,
 'RIIVR TWO Arrival'),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), 'SADDE6', ARRAY['06L', '06R', '07L'],
 '[{"ident": "SADDE", "lat": 33.65, "lon": -117.80}, {"ident": "SLI", "lat": 33.78, "lon": -118.05}]'::jsonb,
 '{"SADDE": {"max": 14000}, "SLI": {"max": 7000}}'::jsonb,
 'SADDE SIX Arrival')
ON CONFLICT (airport_id, name) DO NOTHING;

-- ============================================================================
-- APPROACHES
-- ============================================================================

-- KJFK Approaches
INSERT INTO approaches (airport_id, runway_id, type, name, category, decision_altitude, minimum_visibility, waypoints, final_approach_course, glideslope_angle, missed_approach) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'),
 (SELECT id FROM runways WHERE airport_id = (SELECT id FROM airports WHERE icao_code = 'KJFK') AND designator = '04L'),
 'ILS', 'ILS RWY 04L', 'CAT_IIIA', 0, 300,
 '[{"ident": "ASALT", "lat": 40.58, "lon": -73.95, "alt": 2000}, {"ident": "ZALPO", "lat": 40.60, "lon": -73.88, "alt": 1500}]'::jsonb,
 44, 3.0,
 '{"climb_to": 2000, "heading": 40, "waypoint": "CORVT"}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'KJFK'),
 (SELECT id FROM runways WHERE airport_id = (SELECT id FROM airports WHERE icao_code = 'KJFK') AND designator = '22R'),
 'ILS', 'ILS RWY 22R', 'CAT_IIIB', 0, 150,
 '[{"ident": "MEALS", "lat": 40.70, "lon": -73.65, "alt": 2500}, {"ident": "CATOD", "lat": 40.68, "lon": -73.70, "alt": 1800}]'::jsonb,
 224, 3.0,
 '{"climb_to": 2000, "heading": 224, "waypoint": "CWIRE"}'::jsonb)
ON CONFLICT (airport_id, name) DO NOTHING;

-- EGLL Approaches
INSERT INTO approaches (airport_id, runway_id, type, name, category, decision_altitude, minimum_visibility, waypoints, final_approach_course, glideslope_angle, missed_approach) VALUES
((SELECT id FROM airports WHERE icao_code = 'EGLL'),
 (SELECT id FROM runways WHERE airport_id = (SELECT id FROM airports WHERE icao_code = 'EGLL') AND designator = '27L'),
 'ILS', 'ILS Z RWY 27L', 'CAT_IIIB', 0, 75,
 '[{"ident": "OCK", "lat": 51.30, "lon": -0.45, "alt": 3000}, {"ident": "BNN", "lat": 51.55, "lon": -0.35, "alt": 2500}]'::jsonb,
 272, 3.0,
 '{"climb_to": 3000, "heading": 272, "waypoint": "BNN"}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'EGLL'),
 (SELECT id FROM runways WHERE airport_id = (SELECT id FROM airports WHERE icao_code = 'EGLL') AND designator = '09R'),
 'ILS', 'ILS Y RWY 09R', 'CAT_IIIB', 0, 75,
 '[{"ident": "LAM", "lat": 51.47, "lon": 0.08, "alt": 3000}, {"ident": "TIMBA", "lat": 51.62, "lon": -0.55, "alt": 2500}]'::jsonb,
 92, 3.0,
 '{"climb_to": 3000, "heading": 92, "waypoint": "LAM"}'::jsonb)
ON CONFLICT (airport_id, name) DO NOTHING;

-- KLAX Approaches
INSERT INTO approaches (airport_id, runway_id, type, name, category, decision_altitude, minimum_visibility, waypoints, final_approach_course, glideslope_angle, missed_approach) VALUES
((SELECT id FROM airports WHERE icao_code = 'KLAX'),
 (SELECT id FROM runways WHERE airport_id = (SELECT id FROM airports WHERE icao_code = 'KLAX') AND designator = '24R'),
 'ILS', 'ILS RWY 24R', 'CAT_IIIB', 0, 150,
 '[{"ident": "LIMMA", "lat": 34.00, "lon": -118.25, "alt": 3000}, {"ident": "GAVIN", "lat": 33.85, "lon": -118.40, "alt": 2000}]'::jsonb,
 249, 3.0,
 '{"climb_to": 2500, "heading": 249, "waypoint": "RAFFS"}'::jsonb),
((SELECT id FROM airports WHERE icao_code = 'KLAX'),
 (SELECT id FROM runways WHERE airport_id = (SELECT id FROM airports WHERE icao_code = 'KLAX') AND designator = '25R'),
 'ILS', 'ILS RWY 25R', 'CAT_IIIA', 200, 550,
 '[{"ident": "JETSA", "lat": 34.05, "lon": -118.30, "alt": 2800}, {"ident": "LIMMA", "lat": 34.00, "lon": -118.25, "alt": 2000}]'::jsonb,
 259, 3.0,
 '{"climb_to": 2500, "heading": 259, "waypoint": "SLI"}'::jsonb)
ON CONFLICT (airport_id, name) DO NOTHING;

-- ============================================================================
-- NAVAIDS
-- ============================================================================

INSERT INTO navigation_database (ident, type, latitude, longitude, frequency, elevation, navaid_class) VALUES
-- VORs
('JFK', 'vor', 40.6398, -73.7789, '115.90', 13, 'H'),
('LGA', 'vor', 40.7772, -73.8726, '113.10', 22, 'H'),
('EWR', 'vor', 40.6925, -74.1687, '108.20', 18, 'H'),
('LAX', 'vor', 33.9425, -118.4081, '113.60', 128, 'H'),
('SFO', 'vor', 37.6189, -122.3750, '115.80', 13, 'H'),

-- European VORs
('BPK', 'vor', 51.7486, -0.1061, '117.50', 342, 'H'),
('LAM', 'vor', 51.4722, 0.0833, '113.60', 420, 'H'),
('OCK', 'vor', 51.3050, -0.4472, '115.30', 170, 'H'),
('DET', 'vor', 51.2997, 0.5989, '117.30', 218, 'H'),
('CPT', 'vor', 51.5050, -0.9478, '114.35', 625, 'H'),

-- Fixes (Waypoints)
('DEEZZ', 'fix', 40.5500, -74.0500, NULL, NULL, NULL),
('SKORR', 'fix', 40.6300, -73.9000, NULL, NULL, NULL),
('LENDY', 'fix', 40.9500, -74.1500, NULL, NULL, NULL),
('BIGGIN', 'fix', 51.3300, 0.0300, NULL, NULL, NULL),
('WOBUN', 'fix', 51.9500, -0.5500, NULL, NULL, NULL),
('TIMBA', 'fix', 51.6200, -0.5500, NULL, NULL, NULL),
('RIIVR', 'fix', 34.1000, -118.0500, NULL, NULL, NULL),
('GAVIN', 'fix', 33.8500, -118.4000, NULL, NULL, NULL)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- COMPANY ROUTES (Sample)
-- ============================================================================

INSERT INTO company_routes (route_name, departure_airport_id, arrival_airport_id, waypoints, typical_altitude, typical_cost_index, distance_nm, estimated_time_minutes) VALUES
('JFKLAX1', 
 (SELECT id FROM airports WHERE icao_code = 'KJFK'),
 (SELECT id FROM airports WHERE icao_code = 'KLAX'),
 '[{"ident": "SKORR"}, {"ident": "J60"}, {"ident": "RIIVR"}]'::jsonb,
 39000, 50, 2475, 330),
('JFKLHR1',
 (SELECT id FROM airports WHERE icao_code = 'KJFK'),
 (SELECT id FROM airports WHERE icao_code = 'EGLL'),
 '[{"ident": "DEEZZ"}, {"ident": "NAT-A"}, {"ident": "LOGAN"}]'::jsonb,
 35000, 60, 3459, 420),
('LAXTYO1',
 (SELECT id FROM airports WHERE icao_code = 'KLAX'),
 (SELECT id FROM airports WHERE icao_code = 'RJTT'),
 '[{"ident": "LAXX"}, {"ident": "PACOTS"}, {"ident": "RJTT"}]'::jsonb,
 41000, 45, 5487, 660)
ON CONFLICT DO NOTHING;

-- ============================================================================
-- A320neo CHECKLISTS
-- ============================================================================

-- Preflight Checklist
INSERT INTO checklists (aircraft_type, phase, title, sequence, is_emergency, is_memory_items) VALUES
('A320neo', 'preflight', 'COCKPIT PREPARATION', 1, false, false),
('A320neo', 'preflight', 'BEFORE START', 2, false, false),
('A320neo', 'engine_start', 'ENGINE START', 1, false, false),
('A320neo', 'taxi', 'AFTER START', 1, false, false),
('A320neo', 'taxi', 'TAXI', 2, false, false),
('A320neo', 'takeoff', 'BEFORE TAKEOFF', 1, false, false),
('A320neo', 'climb', 'AFTER TAKEOFF', 1, false, false),
('A320neo', 'cruise', 'CRUISE', 1, false, false),
('A320neo', 'descent', 'DESCENT PREPARATION', 1, false, false),
('A320neo', 'approach', 'APPROACH', 1, false, false),
('A320neo', 'landing', 'LANDING', 1, false, false),
('A320neo', 'shutdown', 'PARKING', 1, false, false),
('A320neo', 'emergency', 'ENGINE FIRE IN FLIGHT', 1, true, true),
('A320neo', 'emergency', 'CABIN DECOMPRESSION', 2, true, true)
ON CONFLICT (aircraft_type, phase, title) DO NOTHING;

-- Checklist Items for COCKPIT PREPARATION
INSERT INTO checklist_items (checklist_id, sequence, item_text, response_text, is_critical, verification_type) VALUES
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'COCKPIT PREPARATION'), 1, 'PARKING BRAKE', 'ON', false, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'COCKPIT PREPARATION'), 2, 'ADIRS', 'NAV', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'COCKPIT PREPARATION'), 3, 'OXYGEN', 'TESTED', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'COCKPIT PREPARATION'), 4, 'EFIS CONTROL PANELS', 'SET', false, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'COCKPIT PREPARATION'), 5, 'FCU', 'PRESET', false, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'COCKPIT PREPARATION'), 6, 'FUEL QUANTITY', 'CHECKED', true, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'COCKPIT PREPARATION'), 7, 'ELECTRICAL PANEL', 'SET', false, 'visual')
ON CONFLICT DO NOTHING;

-- Checklist Items for BEFORE START
INSERT INTO checklist_items (checklist_id, sequence, item_text, response_text, is_critical, verification_type) VALUES
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE START'), 1, 'PARKING BRAKE', 'ON', false, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE START'), 2, 'BEACON', 'ON', false, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE START'), 3, 'THRUST LEVERS', 'IDLE', true, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE START'), 4, 'SPOILERS', 'RETRACTED', false, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE START'), 5, 'FLAPS', 'RETRACTED', false, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE START'), 6, 'FUEL PUMPS', 'ON', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE START'), 7, 'APU', 'ON/AVAIL', false, 'action')
ON CONFLICT DO NOTHING;

-- Checklist Items for ENGINE START
INSERT INTO checklist_items (checklist_id, sequence, item_text, response_text, is_critical, verification_type) VALUES
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE START'), 1, 'ENGINE MODE SELECTOR', 'IGN/START', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE START'), 2, 'ENGINE MASTER 1', 'ON', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE START'), 3, 'N2 RISING', 'CHECKED', true, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE START'), 4, 'OIL PRESSURE', 'CHECKED', true, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE START'), 5, 'ENGINE MASTER 2', 'ON', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE START'), 6, 'ENGINE MODE SELECTOR', 'NORM', false, 'action')
ON CONFLICT DO NOTHING;

-- Checklist Items for BEFORE TAKEOFF
INSERT INTO checklist_items (checklist_id, sequence, item_text, response_text, is_critical, verification_type) VALUES
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE TAKEOFF'), 1, 'FLIGHT CONTROLS', 'CHECKED', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE TAKEOFF'), 2, 'FLIGHT INSTRUMENTS', 'CHECKED', true, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE TAKEOFF'), 3, 'BRIEFING', 'CONFIRMED', true, 'callout'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE TAKEOFF'), 4, 'V1/VR/V2', 'CHECKED', true, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE TAKEOFF'), 5, 'FLAPS', 'T.O CONFIG', true, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE TAKEOFF'), 6, 'AUTOBRAKE', 'MAX', false, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE TAKEOFF'), 7, 'TAKEOFF CONFIG', 'NORMAL', true, 'visual'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'BEFORE TAKEOFF'), 8, 'CABIN CREW', 'NOTIFIED', false, 'callout')
ON CONFLICT DO NOTHING;

-- Checklist Items for ENGINE FIRE (Emergency)
INSERT INTO checklist_items (checklist_id, sequence, item_text, response_text, is_critical, verification_type) VALUES
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE FIRE IN FLIGHT'), 1, 'AUTOTHRUST', 'OFF', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE FIRE IN FLIGHT'), 2, 'THRUST LEVER AFFECTED', 'IDLE', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE FIRE IN FLIGHT'), 3, 'ENGINE MASTER AFFECTED', 'OFF', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE FIRE IN FLIGHT'), 4, 'ENGINE FIRE PB', 'PUSH', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE FIRE IN FLIGHT'), 5, 'AGENT 1 (AFTER 10 S)', 'DISCHARGE', true, 'action'),
((SELECT id FROM checklists WHERE aircraft_type = 'A320neo' AND title = 'ENGINE FIRE IN FLIGHT'), 6, 'IF FIRE NOT OUT AFTER 30 S: AGENT 2', 'DISCHARGE', true, 'action')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- ACHIEVEMENTS
-- ============================================================================

INSERT INTO achievements (code, name, description, category, criteria, points) VALUES
('FIRST_FLIGHT', 'First Flight', 'Complete your first training session', 'milestones', '{"sessions_completed": 1}'::jsonb, 10),
('FLIGHT_PLANNER', 'Flight Planner', 'Create 10 flight plans', 'milestones', '{"flight_plans_created": 10}'::jsonb, 25),
('PERFECT_APPROACH', 'Perfect Approach', 'Complete an approach with 100% accuracy', 'skill', '{"approach_accuracy": 100}'::jsonb, 50),
('MCDU_MASTER', 'MCDU Master', 'Complete all MCDU tutorials', 'tutorial', '{"tutorials_completed": ["mcdu-basics"]}'::jsonb, 30),
('NAVIGATION_PRO', 'Navigation Pro', 'Complete SID/STAR selection tutorial', 'tutorial', '{"tutorials_completed": ["sid-star-selection"]}'::jsonb, 40),
('EMERGENCY_READY', 'Emergency Ready', 'Complete emergency diversion tutorial', 'tutorial', '{"tutorials_completed": ["emergency-diversion"]}'::jsonb, 50),
('HOUR_BUILDER', 'Hour Builder', 'Accumulate 10 hours of training time', 'milestones', '{"total_hours": 10}'::jsonb, 100),
('STEADY_LEARNER', 'Steady Learner', 'Train for 7 consecutive days', 'dedication', '{"consecutive_days": 7}'::jsonb, 75),
('HIGH_SCORER', 'High Scorer', 'Achieve 95% or higher on 5 sessions', 'skill', '{"high_score_sessions": 5}'::jsonb, 60),
('GLOBE_TROTTER', 'Globe Trotter', 'Plan flights to 20 different airports', 'exploration', '{"unique_airports": 20}'::jsonb, 80)
ON CONFLICT (code) DO NOTHING;

-- ============================================================================
-- SAMPLE WEATHER DATA (for testing)
-- ============================================================================

INSERT INTO weather_reports (airport_id, report_type, raw_text, observation_time, wind_direction, wind_speed, visibility_meters, temperature, dewpoint, altimeter_hpa, flight_category) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'METAR', 
 'KJFK 131256Z 31015KT 10SM FEW040 SCT250 22/12 A3002 RMK AO2',
 NOW() - INTERVAL '1 hour', 310, 15, 16000, 22, 12, 1016.9, 'VFR'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'METAR',
 'EGLL 131250Z 27012KT 9999 FEW035 BKN055 18/10 Q1022',
 NOW() - INTERVAL '1 hour', 270, 12, 10000, 18, 10, 1022.0, 'VFR'),
((SELECT id FROM airports WHERE icao_code = 'KLAX'), 'METAR',
 'KLAX 131253Z 25008KT 10SM SKC 24/14 A2998 RMK AO2',
 NOW() - INTERVAL '1 hour', 250, 8, 16000, 24, 14, 1015.2, 'VFR')
ON CONFLICT DO NOTHING;

INSERT INTO weather_reports (airport_id, report_type, raw_text, observation_time, valid_from, valid_to, flight_category) VALUES
((SELECT id FROM airports WHERE icao_code = 'KJFK'), 'TAF',
 'TAF KJFK 131200Z 1312/1418 31012KT P6SM FEW050 BKN250 TEMPO 1316/1320 4SM -RA BR',
 NOW(), NOW(), NOW() + INTERVAL '30 hours', 'VFR'),
((SELECT id FROM airports WHERE icao_code = 'EGLL'), 'TAF',
 'TAF EGLL 131100Z 1312/1418 27010KT 9999 SCT035 PROB30 1318/1324 5000 RA',
 NOW(), NOW(), NOW() + INTERVAL '30 hours', 'VFR')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- SAMPLE WINDS ALOFT
-- ============================================================================

INSERT INTO winds_aloft (region, forecast_time, altitude_ft, direction, speed, temperature, valid_from, valid_to) VALUES
('KNYC', NOW(), 3000, 300, 15, 12, NOW(), NOW() + INTERVAL '6 hours'),
('KNYC', NOW(), 6000, 290, 25, 5, NOW(), NOW() + INTERVAL '6 hours'),
('KNYC', NOW(), 9000, 280, 35, -2, NOW(), NOW() + INTERVAL '6 hours'),
('KNYC', NOW(), 12000, 275, 45, -10, NOW(), NOW() + INTERVAL '6 hours'),
('KNYC', NOW(), 18000, 270, 65, -22, NOW(), NOW() + INTERVAL '6 hours'),
('KNYC', NOW(), 24000, 265, 85, -35, NOW(), NOW() + INTERVAL '6 hours'),
('KNYC', NOW(), 30000, 260, 110, -45, NOW(), NOW() + INTERVAL '6 hours'),
('KNYC', NOW(), 34000, 255, 125, -52, NOW(), NOW() + INTERVAL '6 hours'),
('KNYC', NOW(), 39000, 250, 140, -56, NOW(), NOW() + INTERVAL '6 hours')
ON CONFLICT DO NOTHING;

-- ============================================================================
-- COMPLETE
-- ============================================================================
-- Seed data includes:
-- - 10 major international airports
-- - 20+ runways with ILS data
-- - 10+ SIDs across KJFK, EGLL, KLAX
-- - 8+ STARs across KJFK, EGLL, KLAX
-- - 6+ ILS approaches
-- - 10+ navaids (VORs and fixes)
-- - 3 company routes
-- - 14 A320neo checklists with items
-- - 10 achievements
-- - Sample weather data
-- ============================================================================
