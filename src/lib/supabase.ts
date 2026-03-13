import { createClient } from '@supabase/supabase-js'
import type { Database } from '../types/database.types'

// ============================================================================
// ENVIRONMENT CONFIGURATION
// ============================================================================

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const isProduction = import.meta.env.PROD

// ============================================================================
// VALIDATION
// ============================================================================

const validateCredentials = (): boolean => {
    if (!supabaseUrl || !supabaseAnonKey) {
        console.warn('⚠️ Supabase credentials not found. Using mock data mode.')
        return false
    }

    if (supabaseUrl === 'https://placeholder.supabase.co' || supabaseAnonKey === 'placeholder-key') {
        console.warn('⚠️ Placeholder Supabase credentials detected. Using mock data mode.')
        return false
    }

    // Additional validation for URL format
    try {
        new URL(supabaseUrl)
    } catch (error) {
        console.error('❌ Invalid Supabase URL format:', error)
        return false
    }

    return true
}

const credentialsValid = validateCredentials()

if (credentialsValid) {
    console.log('✅ Supabase client initialized successfully')
    console.log(`📡 Connected to: ${supabaseUrl}`)
}

// ============================================================================
// CREATE SUPABASE CLIENT
// ============================================================================

export const supabase = createClient<Database>(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder-key',
    {
        auth: {
            // Persist session in localStorage for production
            persistSession: isProduction,
            // Auto-refresh token when it expires
            autoRefreshToken: true,
            // Detect session from URL hash (for OAuth callbacks)
            detectSessionInUrl: true,
            // Storage key for session
            storageKey: 'fms-trainer-auth',
            // Flow type for authentication
            flowType: 'pkce',
        },
        db: {
            schema: 'public'
        },
        global: {
            headers: {
                'x-application-name': 'FMS-Trainer-Dashboard'
            }
        },
        // Realtime configuration
        realtime: {
            params: {
                eventsPerSecond: 10
            }
        }
    }
)

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Check if Supabase is properly configured
 */
export const isSupabaseConfigured = (): boolean => {
    return credentialsValid
}

/**
 * Get current authenticated user
 */
export const getCurrentUser = async () => {
    if (!isSupabaseConfigured()) return null

    const { data: { user }, error } = await supabase.auth.getUser()

    if (error) {
        console.error('Error getting current user:', error)
        return null
    }

    return user
}

/**
 * Get user session
 */
export const getSession = async () => {
    if (!isSupabaseConfigured()) return null

    const { data: { session }, error } = await supabase.auth.getSession()

    if (error) {
        console.error('Error getting session:', error)
        return null
    }

    return session
}

/**
 * Sign out current user
 */
export const signOut = async () => {
    if (!isSupabaseConfigured()) return { error: new Error('Supabase not configured') }

    const { error } = await supabase.auth.signOut()

    if (error) {
        console.error('Error signing out:', error)
    }

    return { error }
}

/**
 * Check if user has specific role
 */
export const hasRole = async (role: 'pilot' | 'instructor' | 'admin' | 'student'): Promise<boolean> => {
    if (!isSupabaseConfigured()) return false

    const user = await getCurrentUser()
    if (!user) return false

    const { data, error } = await supabase
        .from('users')
        .select('role')
        .eq('id', user.id)
        .single<{ role: string }>()

    if (error || !data) return false

    return data.role === role || (role === 'student' && data.role === 'admin')
}

// ============================================================================
// ERROR HANDLERS
// ============================================================================

/**
 * Handle Supabase errors with user-friendly messages
 */
export const handleSupabaseError = (error: any): string => {
    console.error('Supabase error:', error)

    if (!error) return 'An unknown error occurred'

    // Authentication errors
    if (error.message?.includes('Invalid login credentials')) {
        return 'Invalid email or password'
    }
    if (error.message?.includes('Email not confirmed')) {
        return 'Please confirm your email address'
    }
    if (error.message?.includes('User already registered')) {
        return 'This email is already registered'
    }

    // Permission errors
    if (error.code === 'PGRST301' || error.message?.includes('JWT')) {
        return 'Session expired. Please log in again'
    }
    if (error.code === '42501' || error.message?.includes('permission denied')) {
        return 'You do not have permission to perform this action'
    }

    // Database errors
    if (error.code === '23505') { // Unique violation
        return 'This record already exists'
    }
    if (error.code === '23503') { // Foreign key violation
        return 'Cannot delete: record is being used elsewhere'
    }

    // Network errors
    if (error.message?.includes('Failed to fetch')) {
        return 'Network error. Please check your connection'
    }

    // Return the raw message as fallback
    return error.message || 'An error occurred'
}

// ============================================================================
// TYPES
// ============================================================================

export type { Database }

// Export types for convenience
export type User = Database['public']['Tables']['users']['Row']
export type Airport = Database['public']['Tables']['airports']['Row']
export type FlightPlan = Database['public']['Tables']['flight_plans']['Row']
export type TrainingSession = Database['public']['Tables']['training_sessions']['Row']
export type Scenario = Database['public']['Tables']['scenarios']['Row']
