# Instructor Panel & Analytics Usage Guide

## Overview
The Instructor Panel provides comprehensive tools for flight training, scenario management, and postflight analysis. All features are deterministic and run locally in the browser.

## Components

### 1. Instructor Panel
**Location**: Access from main FMS trainer interface
**Purpose**: Real-time failure injection, weather control, and phase override

#### Failure Injection
Available failures and their effects:

1. **Engine 1 Failure**
   - Sets engine 1 status to failed
   - N1 drops to zero
   - Available thrust reduced by 50%
   - Tests: Single-engine operations, asymmetric thrust management

2. **GNSS Drift**
   - Adds intermittent 2° heading bias
   - Simulates GPS degradation
   - Tests: Raw data navigation, cross-checking instruments

3. **Hydraulic Yellow System Failure**
   - Disables yellow hydraulic system
   - Affects certain flight controls
   - Tests: System knowledge, degraded mode operations

4. **Generator 1 Off**
   - Removes primary electrical power source
   - Tests: Electrical system management, emergency procedures

#### Weather Controls
- **Wind Heading**: 0-359° (affects crosswind component)
- **Wind Speed**: 0-80 knots (impacts ground speed and drift)
- **Turbulence**: 0-10 scale (introduces pitch/roll variations)

Enable "Weather Override" to activate custom weather conditions.

#### Phase Override
Force any flight phase to practice specific scenarios:
- Preflight
- Taxi
- Takeoff
- Climb
- Cruise
- Descent
- Approach
- Landing
- Postflight

### 2. Scenario Manager
**Purpose**: Save, load, and share training scenarios

#### Saving Scenarios
1. Configure desired conditions (failures, weather, phase)
2. Enter scenario name
3. Click "Save"
4. Maximum 10 scenarios stored locally

#### Loading Scenarios
- Click "Load" on any saved scenario
- All settings automatically restored
- Failures reapplied
- Weather conditions set

#### Import/Export
- **Export**: Download scenario as JSON file
- **Import**: Load previously exported scenarios
- Share scenarios between trainers/students

#### Sample Scenario File Structure
```json
{
  "name": "Single Engine Approach",
  "timestamp": 1234567890,
  "flightData": {
    "departure": "EDDF",
    "destination": "LFPG",
    "cruiseAltitude": 32000
  },
  "weatherState": {
    "windHeading": 270,
    "windSpeed": 25,
    "turbulence": 5
  },
  "failuresInjected": ["ENGINE_1_FAIL"],
  "flightPhase": "approach"
}
```

### 3. AI Flight Coach
**Purpose**: Deterministic postflight performance analysis

#### Scoring Breakdown (Total: 100 points)

1. **Energy Management (30 points)**
   - Climb speed accuracy (target: 250 kts)
   - Cruise speed maintenance
   - Deduction: Up to 15 points for major deviations

2. **Approach Stability (35 points)**
   - Altitude variance (should be <200 ft)
   - Speed stability (should be <30 kts variation)
   - Deduction: Up to 20 points for altitude, 15 for speed

3. **Checklist Compliance (15 points)**
   - Cost Index configured: 5 points
   - Alternate airport set: 5 points
   - Performance data entered: 5 points

4. **Fuel Management (20 points)**
   - Actual vs. predicted fuel remaining
   - <8% variance: Full points
   - 8-15% variance: -6 points
   - >15% variance: -12 points

#### Performance Grades
- **A+ (95-100)**: Outstanding, professional-level performance
- **A (90-94)**: Excellent execution
- **B (75-89)**: Good performance with minor issues
- **C (60-74)**: Acceptable but needs improvement
- **D (<60)**: Multiple areas requiring attention

#### Using the Coach
1. Complete a flight session (telemetry auto-recorded)
2. Click "Analyze Flight" in AI Coach panel
3. Review overall score and detailed breakdown
4. Read feedback bullets for specific improvements

### 4. Analytics Dashboard
**Purpose**: Visual flight data analysis and replay

#### Features

**Replay Controls**
- Play/Pause flight replay
- Speed options: 0.5x, 1x, 2x
- Scrub through timeline with slider
- Current state display (phase, altitude, speed, V/S)

**Charts Available**
1. **Altitude & Speed**
   - Dual-axis chart
   - Altitude (ft) vs Speed (kts) over time
   - Identify climb/descent profiles

2. **Fuel & Thrust**
   - Fuel remaining (kg)
   - Average engine thrust (%)
   - Track fuel burn rates

3. **Vertical Speed**
   - Vertical speed indicator (fpm)
   - Analyze climb/descent rates
   - Identify approach stability

#### Replay Usage
1. Record flight by operating normally
2. Open Analytics Dashboard
3. Use replay controls to review flight
4. Correlate chart data with flight events
5. Identify areas for improvement

## Test Scenarios

### Scenario 1: Single Engine Approach
**Objective**: Practice approach with one engine inoperative

1. Load or create scenario:
   - Phase: Cruise
   - Inject: Engine 1 Failure
   - Weather: Crosswind (270°, 15 kts)
2. Descend and configure for approach
3. Maintain speed +5/-0 kts
4. Complete landing
5. Review AI Coach feedback on approach stability

**Expected Score**: 75-85 (asymmetric thrust affects energy management)

### Scenario 2: Adverse Weather Landing
**Objective**: Land in challenging weather

1. Configure:
   - Phase: Approach
   - Wind: 45° crosswind, 30 kts
   - Turbulence: 8/10
2. Maintain centerline
3. Control airspeed ±5 kts
4. Complete landing
5. Check analytics for speed/altitude stability

**Expected Score**: 70-80 (turbulence affects stability scores)

### Scenario 3: System Failure Training
**Objective**: Manage multiple system failures

1. Configure:
   - Phase: Cruise
   - Inject: GNSS Drift + Hydraulic Yellow Fail
2. Verify navigation using raw data
3. Manage hydraulic limitations
4. Complete approach and landing
5. Review checklist compliance score

**Expected Score**: 65-75 (system failures require additional workload)

## Deterministic Rules

All scoring and analysis follows fixed algorithms:

### Energy Management
```
Score = 30
If climb_speed_deviation > 30 kts: Score -= 15
Else if climb_speed_deviation > 15 kts: Score -= 8
If cruise_speed_deviation > 20 kts: Score -= 10
```

### Approach Stability
```
Score = 35
altitude_variance = max_alt - min_alt in approach phase
If altitude_variance > 500 ft: Score -= 20
Else if altitude_variance > 200 ft: Score -= 10

speed_variance = max_speed - min_speed in approach
If speed_variance > 30 kts: Score -= 15
```

### Fuel Management
```
Score = 20
fuel_difference_percent = |actual - predicted| / initial_fuel * 100
If fuel_difference_percent > 15%: Score -= 12
Else if fuel_difference_percent > 8%: Score -= 6
```

## Data Persistence

### localStorage Items
- **fms-scenarios**: Array of saved scenarios (max 10)
- **fms-telemetry**: Session telemetry buffer
- Auto-cleanup: Oldest scenarios removed when limit reached

### Telemetry Recording
- Frequency: Every simulation tick (~60 Hz for display update)
- Data captured: timestamp, phase, attitude, speeds, thrust, fuel
- Buffer size: Limited by browser memory (typically 10,000+ samples)

## Tips for Instructors

1. **Progressive Training**
   - Start with single failures
   - Gradually increase complexity
   - Combine weather + failures for advanced training

2. **Scenario Libraries**
   - Create scenario packs for different training modules
   - Export and share within training organization
   - Standardize evaluation criteria

3. **Performance Tracking**
   - Save session summaries
   - Compare scores over time
   - Focus practice on lowest-scoring areas

4. **Debrief Process**
   - Use replay to review critical moments
   - Correlate chart data with student decisions
   - Reference AI Coach feedback for structured debrief

## Troubleshooting

**Issue**: Telemetry not recording
- **Solution**: Ensure flight session is active and aircraft is responding to controls

**Issue**: Scenarios not saving
- **Solution**: Check browser localStorage not full; clear old data

**Issue**: AI Coach shows 0 score
- **Solution**: Complete at least one full flight phase before analysis

**Issue**: Charts not displaying
- **Solution**: Record more telemetry data (minimum 50 samples recommended)

## Future Enhancement Areas
(For potential V11 updates - not implemented)
- Wind shear scenarios
- ILS/Glideslope failures
- Engine fire drills
- Rapid decompression
- Multi-session comparison analytics
