// FMS Trainer Dashboard - Database Service
// Version 2.0 - Complete service layer for all database operations
// Supports 26 tables including navigation, weather, checklists, and tutorials

import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type {
    Database,
    User,
    Airport,
    Runway,
    SID,
    STAR,
    Approach,
    Navaid,
    CompanyRoute,
    WeatherReport,
    WindsAloft,
    Checklist,
    ChecklistItem,
    TutorialProgressRecord,
    ExamResultRecord,
    Scenario,
    TrainingSession,
    FlightPlan,
    Achievement,
    UserAchievement,
    TrainingSessionInsert,
    TrainingSessionUpdate,
    FlightPlanInsert,
    FlightPlanUpdate,
} from '@/types/database.types';

// ============================================================================
// HELPER TYPES
// ============================================================================

type Tables = Database['public']['Tables'];

interface AirportProcedures {
    sids: SID[];
    stars: STAR[];
    approaches: Approach[];
    runways: Runway[];
}

interface WeatherBriefing {
    departure_metar: WeatherReport | null;
    departure_taf: WeatherReport | null;
    arrival_metar: WeatherReport | null;
    arrival_taf: WeatherReport | null;
    alternate_metar: WeatherReport | null;
    winds_aloft: WindsAloft[];
}

interface UserStats {
    total_sessions: number;
    completed_sessions: number;
    total_flight_time: number;
    average_score: number;
    achievements_count: number;
    total_points: number;
}

// ============================================================================
// DATABASE SERVICE CLASS
// ============================================================================

export class DatabaseService {
    // --------------------------------------------------------------------------
    // CONFIGURATION CHECK
    // --------------------------------------------------------------------------

    static isConfigured(): boolean {
        return isSupabaseConfigured();
    }

    // --------------------------------------------------------------------------
    // AIRPORT & NAVIGATION DATA
    // --------------------------------------------------------------------------

    /**
     * Get all active airports
     */
    static async getAirports(): Promise<Airport[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('airports')
            .select('*')
            .eq('is_active', true)
            .order('icao_code');

        if (error) {
            console.error('Error fetching airports:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get airport by ICAO code
     */
    static async getAirportByICAO(icao: string): Promise<Airport | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('airports')
            .select('*')
            .eq('icao_code', icao.toUpperCase())
            .single();

        if (error) {
            console.error('Error fetching airport:', error);
            return null;
        }
        return data;
    }

    /**
     * Get runways for an airport
     */
    static async getRunwaysByAirport(airportId: string): Promise<Runway[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('runways')
            .select('*')
            .eq('airport_id', airportId)
            .eq('is_active', true)
            .order('designator');

        if (error) {
            console.error('Error fetching runways:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get SIDs for an airport
     */
    static async getSIDsByAirport(airportId: string): Promise<SID[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('sids')
            .select('*')
            .eq('airport_id', airportId)
            .eq('is_active', true)
            .order('name');

        if (error) {
            console.error('Error fetching SIDs:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get STARs for an airport
     */
    static async getSTARsByAirport(airportId: string): Promise<STAR[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('stars')
            .select('*')
            .eq('airport_id', airportId)
            .eq('is_active', true)
            .order('name');

        if (error) {
            console.error('Error fetching STARs:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get approaches for an airport
     */
    static async getApproachesByAirport(airportId: string): Promise<Approach[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('approaches')
            .select('*')
            .eq('airport_id', airportId)
            .eq('is_active', true)
            .order('name');

        if (error) {
            console.error('Error fetching approaches:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get all procedures for an airport (SIDs, STARs, approaches, runways)
     */
    static async getAirportProcedures(icao: string): Promise<AirportProcedures | null> {
        if (!this.isConfigured()) return null;

        const airport = await this.getAirportByICAO(icao);
        if (!airport) return null;

        const [runways, sids, stars, approaches] = await Promise.all([
            this.getRunwaysByAirport(airport.id),
            this.getSIDsByAirport(airport.id),
            this.getSTARsByAirport(airport.id),
            this.getApproachesByAirport(airport.id),
        ]);

        return { sids, stars, approaches, runways };
    }

    /**
     * Search navaids by identifier
     */
    static async searchNavaids(query: string, limit = 20): Promise<Navaid[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('navigation_database')
            .select('*')
            .ilike('ident', `${query}%`)
            .eq('is_active', true)
            .limit(limit);

        if (error) {
            console.error('Error searching navaids:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get company routes
     */
    static async getCompanyRoutes(departureIcao?: string, arrivalIcao?: string): Promise<CompanyRoute[]> {
        if (!this.isConfigured()) return [];

        let query = supabase
            .from('company_routes')
            .select(`
        *,
        departure:airports!departure_airport_id(icao_code, name),
        arrival:airports!arrival_airport_id(icao_code, name)
      `)
            .eq('is_public', true);

        if (departureIcao) {
            const depAirport = await this.getAirportByICAO(departureIcao);
            if (depAirport) {
                query = query.eq('departure_airport_id', depAirport.id);
            }
        }

        if (arrivalIcao) {
            const arrAirport = await this.getAirportByICAO(arrivalIcao);
            if (arrAirport) {
                query = query.eq('arrival_airport_id', arrAirport.id);
            }
        }

        const { data, error } = await query.order('usage_count', { ascending: false });

        if (error) {
            console.error('Error fetching company routes:', error);
            return [];
        }
        return data || [];
    }

    // --------------------------------------------------------------------------
    // WEATHER DATA
    // --------------------------------------------------------------------------

    /**
     * Get latest METAR for an airport
     */
    static async getLatestMETAR(icao: string): Promise<WeatherReport | null> {
        if (!this.isConfigured()) return null;

        const airport = await this.getAirportByICAO(icao);
        if (!airport) return null;

        const { data, error } = await supabase
            .from('weather_reports')
            .select('*')
            .eq('airport_id', airport.id)
            .eq('report_type', 'METAR')
            .order('observation_time', { ascending: false })
            .limit(1)
            .single();

        if (error) {
            console.error('Error fetching METAR:', error);
            return null;
        }
        return data;
    }

    /**
     * Get latest TAF for an airport
     */
    static async getLatestTAF(icao: string): Promise<WeatherReport | null> {
        if (!this.isConfigured()) return null;

        const airport = await this.getAirportByICAO(icao);
        if (!airport) return null;

        const { data, error } = await supabase
            .from('weather_reports')
            .select('*')
            .eq('airport_id', airport.id)
            .eq('report_type', 'TAF')
            .order('observation_time', { ascending: false })
            .limit(1)
            .single();

        if (error) {
            console.error('Error fetching TAF:', error);
            return null;
        }
        return data;
    }

    /**
     * Get weather briefing for a flight
     */
    static async getWeatherBriefing(
        departureIcao: string,
        arrivalIcao: string,
        alternateIcao?: string
    ): Promise<WeatherBriefing> {
        const [depMetar, depTaf, arrMetar, arrTaf, altMetar, winds] = await Promise.all([
            this.getLatestMETAR(departureIcao),
            this.getLatestTAF(departureIcao),
            this.getLatestMETAR(arrivalIcao),
            this.getLatestTAF(arrivalIcao),
            alternateIcao ? this.getLatestMETAR(alternateIcao) : Promise.resolve(null),
            this.getWindsAloft(),
        ]);

        return {
            departure_metar: depMetar,
            departure_taf: depTaf,
            arrival_metar: arrMetar,
            arrival_taf: arrTaf,
            alternate_metar: altMetar,
            winds_aloft: winds,
        };
    }

    /**
     * Get current winds aloft forecasts
     */
    static async getWindsAloft(region?: string): Promise<WindsAloft[]> {
        if (!this.isConfigured()) return [];

        let query = supabase
            .from('winds_aloft')
            .select('*')
            .gte('valid_to', new Date().toISOString())
            .order('altitude_ft');

        if (region) {
            query = query.eq('region', region);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching winds aloft:', error);
            return [];
        }
        return data || [];
    }

    // --------------------------------------------------------------------------
    // CHECKLISTS
    // --------------------------------------------------------------------------

    /**
     * Get checklists for an aircraft type
     */
    static async getChecklists(aircraftType: string, phase?: string): Promise<Checklist[]> {
        if (!this.isConfigured()) return [];

        let query = supabase
            .from('checklists')
            .select('*')
            .eq('aircraft_type', aircraftType)
            .order('sequence');

        if (phase) {
            query = query.eq('phase', phase);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching checklists:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get checklist items for a checklist
     */
    static async getChecklistItems(checklistId: string): Promise<ChecklistItem[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('checklist_items')
            .select('*')
            .eq('checklist_id', checklistId)
            .order('sequence');

        if (error) {
            console.error('Error fetching checklist items:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get full checklists with items for an aircraft
     */
    static async getFullChecklists(aircraftType: string): Promise<(Checklist & { items: ChecklistItem[] })[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('checklists')
            .select(`
        *,
        items:checklist_items(*)
      `)
            .eq('aircraft_type', aircraftType)
            .order('sequence')
            .order('sequence', { foreignTable: 'checklist_items' });

        if (error) {
            console.error('Error fetching full checklists:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Save checklist progress for a session
     */
    static async saveChecklistProgress(
        sessionId: string,
        checklistItemId: string,
        completed: boolean,
        timeSpent?: number
    ): Promise<boolean> {
        if (!this.isConfigured()) return false;

        const { error } = await supabase
            .from('session_checklist_progress')
            .upsert({
                session_id: sessionId,
                checklist_item_id: checklistItemId,
                completed,
                completed_at: completed ? new Date().toISOString() : null,
                time_spent_seconds: timeSpent,
            });

        if (error) {
            console.error('Error saving checklist progress:', error);
            return false;
        }
        return true;
    }

    // --------------------------------------------------------------------------
    // TUTORIAL PROGRESS
    // --------------------------------------------------------------------------

    /**
     * Get tutorial progress for a user
     */
    static async getTutorialProgress(userId: string): Promise<TutorialProgressRecord[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('tutorial_progress')
            .select('*')
            .eq('user_id', userId)
            .order('last_attempted_at', { ascending: false });

        if (error) {
            console.error('Error fetching tutorial progress:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get progress for a specific tutorial
     */
    static async getTutorialProgressById(
        userId: string,
        tutorialId: string
    ): Promise<TutorialProgressRecord | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('tutorial_progress')
            .select('*')
            .eq('user_id', userId)
            .eq('tutorial_id', tutorialId)
            .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
            console.error('Error fetching tutorial progress:', error);
            return null;
        }
        return data;
    }

    /**
     * Update tutorial progress
     */
    static async updateTutorialProgress(
        userId: string,
        tutorialId: string,
        currentStep: number,
        completed: boolean,
        score?: number
    ): Promise<boolean> {
        if (!this.isConfigured()) return false;

        const existing = await this.getTutorialProgressById(userId, tutorialId);

        const { error } = await supabase
            .from('tutorial_progress')
            .upsert({
                user_id: userId,
                tutorial_id: tutorialId,
                current_step: currentStep,
                completed,
                score,
                completed_at: completed ? new Date().toISOString() : null,
                attempts: existing ? existing.attempts + 1 : 1,
                last_attempted_at: new Date().toISOString(),
            });

        if (error) {
            console.error('Error updating tutorial progress:', error);
            return false;
        }
        return true;
    }

    /**
     * Get exam results for a user
     */
    static async getExamResults(userId: string): Promise<ExamResultRecord[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('exam_results')
            .select('*')
            .eq('user_id', userId)
            .order('completed_at', { ascending: false });

        if (error) {
            console.error('Error fetching exam results:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Save exam result
     */
    static async saveExamResult(
        userId: string,
        tutorialId: string,
        score: number,
        totalSteps: number,
        correctSteps: number,
        timeElapsed: number,
        actionLog: unknown[],
        passingScore = 70
    ): Promise<boolean> {
        if (!this.isConfigured()) return false;

        const { error } = await supabase.from('exam_results').insert({
            user_id: userId,
            tutorial_id: tutorialId,
            score,
            total_steps: totalSteps,
            correct_steps: correctSteps,
            time_elapsed_seconds: timeElapsed,
            action_log: actionLog,
            passed: score >= passingScore,
            passing_score: passingScore,
        });

        if (error) {
            console.error('Error saving exam result:', error);
            return false;
        }
        return true;
    }

    // --------------------------------------------------------------------------
    // SCENARIOS
    // --------------------------------------------------------------------------

    /**
     * Get published scenarios
     */
    static async getPublishedScenarios(aircraftType?: string): Promise<Scenario[]> {
        if (!this.isConfigured()) return [];

        let query = supabase
            .from('scenarios')
            .select('*')
            .eq('is_published', true)
            .order('difficulty_level')
            .order('name');

        if (aircraftType) {
            query = query.eq('aircraft_type', aircraftType);
        }

        const { data, error } = await query;

        if (error) {
            console.error('Error fetching scenarios:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get scenario by ID
     */
    static async getScenarioById(id: string): Promise<Scenario | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('scenarios')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching scenario:', error);
            return null;
        }
        return data;
    }

    // --------------------------------------------------------------------------
    // TRAINING SESSIONS
    // --------------------------------------------------------------------------

    /**
     * Get training sessions for a user
     */
    static async getTrainingSessions(userId: string, limit = 50): Promise<TrainingSession[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('training_sessions')
            .select(`
        *,
        scenario:scenarios(name, difficulty_level),
        flight_plan:flight_plans(departure_icao, arrival_icao)
      `)
            .eq('user_id', userId)
            .order('start_time', { ascending: false })
            .limit(limit);

        if (error) {
            console.error('Error fetching training sessions:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Create a new training session
     */
    static async createTrainingSession(session: TrainingSessionInsert): Promise<TrainingSession | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('training_sessions')
            .insert(session)
            .select()
            .single();

        if (error) {
            console.error('Error creating training session:', error);
            return null;
        }
        return data;
    }

    /**
     * Update a training session
     */
    static async updateTrainingSession(
        id: string,
        updates: TrainingSessionUpdate
    ): Promise<TrainingSession | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('training_sessions')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating training session:', error);
            return null;
        }
        return data;
    }

    /**
     * Complete a training session
     */
    static async completeTrainingSession(
        id: string,
        score: number,
        durationMinutes: number
    ): Promise<boolean> {
        if (!this.isConfigured()) return false;

        const { error } = await supabase
            .from('training_sessions')
            .update({
                end_time: new Date().toISOString(),
                score,
                duration_minutes: durationMinutes,
                completion_status: 'completed',
            })
            .eq('id', id);

        if (error) {
            console.error('Error completing training session:', error);
            return false;
        }
        return true;
    }

    // --------------------------------------------------------------------------
    // FLIGHT PLANS
    // --------------------------------------------------------------------------

    /**
     * Get flight plans for a user
     */
    static async getFlightPlans(userId: string): Promise<FlightPlan[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('flight_plans')
            .select(`
        *,
        sid:sids(name),
        star:stars(name),
        approach:approaches(name)
      `)
            .eq('user_id', userId)
            .order('updated_at', { ascending: false });

        if (error) {
            console.error('Error fetching flight plans:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get a flight plan by ID
     */
    static async getFlightPlanById(id: string): Promise<FlightPlan | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('flight_plans')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching flight plan:', error);
            return null;
        }
        return data;
    }

    /**
     * Create a new flight plan
     */
    static async createFlightPlan(flightPlan: FlightPlanInsert): Promise<FlightPlan | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('flight_plans')
            .insert(flightPlan)
            .select()
            .single();

        if (error) {
            console.error('Error creating flight plan:', error);
            return null;
        }
        return data;
    }

    /**
     * Update a flight plan
     */
    static async updateFlightPlan(
        id: string,
        updates: FlightPlanUpdate
    ): Promise<FlightPlan | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('flight_plans')
            .update({
                ...updates,
                updated_at: new Date().toISOString(),
            })
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating flight plan:', error);
            return null;
        }
        return data;
    }

    /**
     * Delete a flight plan
     */
    static async deleteFlightPlan(id: string): Promise<boolean> {
        if (!this.isConfigured()) return false;

        const { error } = await supabase.from('flight_plans').delete().eq('id', id);

        if (error) {
            console.error('Error deleting flight plan:', error);
            return false;
        }
        return true;
    }

    // --------------------------------------------------------------------------
    // USER STATS & ACHIEVEMENTS
    // --------------------------------------------------------------------------

    /**
     * Get user profile
     */
    static async getUserProfile(userId: string): Promise<User | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single();

        if (error) {
            console.error('Error fetching user profile:', error);
            return null;
        }
        return data;
    }

    /**
     * Get user statistics
     */
    static async getUserStats(userId: string): Promise<UserStats | null> {
        if (!this.isConfigured()) return null;

        const { data, error } = await supabase.rpc('get_user_stats', {
            p_user_id: userId,
        });

        if (error) {
            console.error('Error fetching user stats:', error);
            return null;
        }
        return data?.[0] || null;
    }

    /**
     * Get all achievements
     */
    static async getAchievements(): Promise<Achievement[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('achievements')
            .select('*')
            .order('points');

        if (error) {
            console.error('Error fetching achievements:', error);
            return [];
        }
        return data || [];
    }

    /**
     * Get user's unlocked achievements
     */
    static async getUserAchievements(userId: string): Promise<(UserAchievement & { achievement: Achievement })[]> {
        if (!this.isConfigured()) return [];

        const { data, error } = await supabase
            .from('user_achievements')
            .select(`
        *,
        achievement:achievements(*)
      `)
            .eq('user_id', userId)
            .order('unlocked_at', { ascending: false });

        if (error) {
            console.error('Error fetching user achievements:', error);
            return [];
        }
        return data || [];
    }

    // --------------------------------------------------------------------------
    // REAL-TIME SUBSCRIPTIONS
    // --------------------------------------------------------------------------

    /**
     * Subscribe to training session updates
     */
    static subscribeToSession(
        sessionId: string,
        callback: (session: TrainingSession) => void
    ) {
        return supabase
            .channel(`session:${sessionId}`)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'training_sessions',
                    filter: `id=eq.${sessionId}`,
                },
                (payload) => {
                    callback(payload.new as TrainingSession);
                }
            )
            .subscribe();
    }

    /**
     * Subscribe to weather updates for airports
     */
    static subscribeToWeather(
        airportIds: string[],
        callback: (weather: WeatherReport) => void
    ) {
        return supabase
            .channel('weather_updates')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'weather_reports',
                },
                (payload) => {
                    const weather = payload.new as WeatherReport;
                    if (airportIds.includes(weather.airport_id)) {
                        callback(weather);
                    }
                }
            )
            .subscribe();
    }
}

export default DatabaseService;
