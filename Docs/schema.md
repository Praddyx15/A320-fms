# Data Schema - FMS Trainer

This document defines the data structures and state schemas used throughout the FMS Trainer application.

## Global State (Zustand)

The `useFMSStore` manages several key data domains:

### 1. Flight Data
Tracks the mission-specific parameters.

| Variable | Type | Description |
| :--- | :--- | :--- |
| `departure` | `string` | ICAO code of origin airport |
| `destination` | `string` | ICAO code of destination airport |
| `cruiseAltitude` | `number` | Planned altitude in feet |
| `zeroFuelWeight` | `number` | Aircraft weight without fuel (Kg) |

### 2. Controls State
Real-time aircraft parameters and autopilot targets.

| Variable | Type | Description |
| :--- | :--- | :--- |
| `pitch`, `roll`, `heading` | `number` | Attitude and direction |
| `ias`, `mach`, `altitude` | `number` | Performance metrics |
| `ap1Active`, `ap2Active` | `boolean` | Autopilot engagement status |
| `lateralMode` | `enum` | HDG, NAV, LOC, etc. |
| `verticalMode` | `enum` | ALT, CLB, DES, GS, etc. |

### 3. FMS Internal State
MCDU-specific data.

| Variable | Type | Description |
| :--- | :--- | :--- |
| `currentPage` | `string` | Active MCDU menu page |
| `scratchpad` | `string` | Current text buffer |
| `waypoints` | `Waypoint[]` | Array of path coordinates |

## Supabase Schema

### `flight_sessions`
- `id` (UUID): Primary key.
- `user_id` (UUID): Reference to user.
- `score` (Int): Exam proficiency score.
- `telemetry_log` (JSONB): Compressed array of `TelemetrySnapshot`.

### `user_profiles`
- `id` (UUID): Reference to auth.
- `certification_level` (String): Level achieved.
- `training_progress` (JSONB): Completed modules and timestamps.
```
