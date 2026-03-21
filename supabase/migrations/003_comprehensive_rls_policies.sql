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
