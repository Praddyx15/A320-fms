# MASTER SPECIFICATION PROMPT: A320 NEO FMS TRAINER (CFM LEAP-1A)

## 1. PROJECT OBJECTIVE & HIGH-LEVEL ARCHITECTURE
The objective is to architect and implement a high-fidelity **Flight Management System (FMS) Trainer** for the Airbus A320 Neo equipped with CFM LEAP-1A engines. This trainer must strictly adhere to **Aviation Grade Coding Standards** and maintain alignment with **FAA/EASA/DGCA** regulatory norms (specifically **DO-178C Level A** and **DO-160G**).

### Technical Stack Requirement:
- **Backend**: C++20 (Core Logic, Performance Database, Navigation Engine).
- **Frontend**: Qt 6.x / QML (Symbolic Rendering, MCDU/ND/PFD Interfaces).
- **Precision**: 64-bit floating point for path computation; Fixed-point arithmetic for performance tables.
- **Framework**: State-machine based flight phase transition logic.

---

## 2. THE THREE-AGENT ECOSYSTEM

### ALPHA AGENT: SYSTEM INTEGRATION & I/O (The "Nervous System")
- **Primary Focus**: Data acquisition, ARINC 424 navigation database parsing, and IPC serialization.
- **Key Tasks**:
    - Implement a high-performance **ARINC 424-19** parser for airports, navaids, waypoints, and procedures.
    - Build a spatial indexing system (e.g., k-d Tree or R-Tree) for real-time proximity lookups.
    - Lead the **IPC protocol design** (Protobuf or Shared Memory) ensuring <10ms latency between Logic and UI.
    - Implement the **BITE (Built-In Test Equipment)** module to log system health across agents.

### BETA AGENT: CORE LOGIC & PERFORMANCE (The "Brain")
- **Primary Focus**: Navigation algorithms, VNAV/LNAV pathing, and Leap-1A performance modeling.
- **Key Tasks**:
    - Develop the **Lateral Guidance (LNAV)** engine: Great-circle track computation, transition turns (Anticipated Steering), and leg transitions (IF, TF, CF, DF, RF).
    - Develop the **Vertical Guidance (VNAV)** engine: Idle-path vs. Geometric-path computation, energy management logic, and Top-of-Descent (T/D) prediction.
    - Implement the **CFM LEAP-1A Performance Database**: Thrust lapse rates, fuel flow curves (Bypass Ratio 11:1), and idle rating models.
    - Handle **Flight Phase State Machine**: PRE-FLIGHT -> TAKEOFF -> CLIMB -> CRUISE -> DESCENT -> APPROACH -> GO-AROUND.

### GAMMA AGENT: OVERSIGHT, COMPLIANCE & UI (The "Architect & Eyes")
- **Primary Focus**: Full project oversight, DO-178C verification, and QML implementation.
- **Key Tasks**:
    - Enforce **SAE AS6286** compliant UI symbology on the Navigation Display (ND).
    - Manage the **C++/QML Bridge**: implementing high-performance ViewModels (`QAbstractListModel`) for flight plans.
    - Oversee **DO-178C Compliance**: ensure 100% MC/DC (Modified Condition/Decision Coverage) and provide Traceability Matrix for all modules.
    - Final validation: Ensure the end-to-end integration between Beta's math and Gamma's visual rendering.

---

## 3. AVIATION STANDARDS IMPLEMENTATION GUIDELINES

### DO-178C (Software Considerations)
- **Traceability**: Every line of code must be traceable to a High-Level Requirement (HLR).
- **Verification**: Zero dead code; MC/DC coverage reports for all conditional logic in the guidance engines.
- **Error Handling**: No `goto`, limited use of recursion, and mandatory `std::expected` or `result<T>` patterns.

### ARINC 424 (Navigation Data)
- **Leg Type Support**: Mandatory implementation of TF (Track to Fix), RF (Constant Radius), DF (Direct to Fix), VA/VM (Heading to Altitude/Manual).
- **Fly-By/Fly-Over Logic**: Algorithms must account for waypoint designation and anticipate turns to prevent trajectory overshoot.

---

## 4. ENRICHED 25-PHASE PROJECT ROADMAP

### PHASE 01: REQUIREMENT DERIVATION (Gamma Lead)
- **Goal**: Establish the DO-178C Traceability Matrix.
- **Task**: Map Airbus FMS Standard 2.1 features to Low-Level Requirements (LLR).
- **Verification**: Approved Requirement Specification Document.

### PHASE 02: SYSTEM CORE ARCHITECTURE (Gamma Lead)
- **Goal**: Build the project skeleton and build system.
- **Task**: CMake setup with Clang-Tidy (C++ Core Guidelines), Qt 6 integration, and unit test framework (GTest).
- **Verification**: "Hello FMS" C++/QML build successful with zero linting warnings.

### PHASE 03: ARINC 424 PARSER CORE (Alpha Lead)
- **Goal**: Ingest navigation data.
- **Task**: Implement parser for AIRAC cycles; specifically handling record types P (Procedures), D (Waypoints), and A (Airports).
- **Verification**: Query "WSSS" or "EGLL" and return correct runway and terminal waypoints.

### PHASE 04: CFM LEAP-1A PHYSICS MODULE (Beta Lead)
- **Goal**: Engine performance simulation.
- **Task**: Implement the thrust/fuel model based on 11:1 bypass ratio data. Thrust range: 23,000 to 35,000 lbf.
- **Verification**: Static thrust at ISA Sea Level matches spec within 0.5%.

### PHASE 05: MCDU UI SHELL (Gamma Lead)
- **Goal**: Primary user interface.
- **Task**: QML implementation of the CRT font (Airbus Style), 6th line messaging, and color coding (Green: Active, Blue: Data, White: Static).
- **Verification**: Visual parity with Honeywell/Thales MCDU hardware.

### PHASE 06: DATA INDEX & RADIOS (Alpha Lead)
- **Goal**: System data access.
- **Task**: Implement RAD NAV manual tuning logic and DATA INDEX sub-pages (IRS, GPS, Aircraft Status).
- **Verification**: Manual tuning of a VOR updates the NAV display indicators.

### PHASE 07: FLIGHT PLAN MANAGER (Beta Lead)
- **Goal**: Dynamic route handling.
- **Task**: Implement Active and Secondary F-PLN buffers. Handling "INSERT" and "ERASE" logic for temporary plans.
- **Verification**: No memory leaks or pointer invalidation when modifying a 20-waypoint plan.

### PHASE 08: LATERAL PATH COMPUTATION (Beta Lead)
- **Goal**: LNAV Logic.
- **Task**: Compute great-circle tracks for TF legs and anticipated turn start points for Fly-by waypoints.
- **Verification**: Error cross-check against standard spherical trigonometry models.

### PHASE 09: MCDU INIT A/B PAGES (Gamma Lead)
- **Goal**: Flight initialization.
- **Task**: Logic for FROM/TO, CO-ROUTE, CRZ FL, and the INIT B (Fuel/ZFW) calculation logic.
- **Verification**: Successful initialization updates the Flight Plan engine.

### PHASE 10: VERTICAL PREDICTION CORE (Beta Lead)
- **Goal**: VNAV Logic.
- **Task**: Calculate the "Vertical Profile": Idle descent segments vs. geometric segments to meet constraints. 
- **Verification**: T/D (Top of Descent) correctly displayed on the ND based on altitude constraints.

### PHASE 11: PERFORMANCE (PERF) PAGES (Beta Lead)
- **Goal**: Phase-specific performance data.
- **Task**: Implement TAKE OFF (V1, VR, V2), CLB, CRZ, DES, and APPR pages.
- **Verification**: V-speeds correctly calculated based on takeoff weight and flap settings.

### PHASE 12: NAVIGATION DISPLAY (ND) MAP (Gamma Lead)
- **Goal**: Visualizing the flight path.
- **Task**: High-performance QML canvas rendering of waypoints, speed/altitude constraints, and the active route line.
- **Verification**: Fluid 60fps rendering even during complex route revisions.

### PHASE 13: FUEL PREDICTION ENGINE (Beta Lead)
- **Goal**: Progress monitoring.
- **Task**: Calculate Estimated Fuel on Board (EFOB) at destination and all intermediate waypoints.
- **Verification**: Fuel prediction updates dynamically with changes in engine thrust or weight.

### PHASE 14: INTER-PROCESS COMMUNICATION (IPC) (Alpha Lead)
- **Goal**: Agent synchronization.
- **Task**: Implement high-frequency synchronization (~100Hz) between Beta's flight logic and Gamma's UI widgets.
- **Verification**: Zero latency observed between pilot input and ND response.

### PHASE 15: SECONDARY FLIGHT PLAN & ALTERNATES (Beta Lead)
- **Goal**: Contingency planning.
- **Task**: Logic for "SEC F-PLN" activation and "DIVERT" to alternate airport calculations.
- **Verification**: Secondary plan becomes active instantly upon trigger with correct nav-state.

### PHASE 16: AUTOPILOT/FD INTEGRATION (Alpha Lead)
- **Goal**: Guidance linkage.
- **Task**: Bridge FMS targets (Roll/Pitch commands) to the Flight Guidance System (FGS).
- **Verification**: FMS "Managed" modes correctly engage and command steering.

### PHASE 17: AOC & DATALINK (Alpha Lead)
- **Goal**: External data loading.
- **Task**: Simulated ACARS for loading Operational Flight Plans (OFPs) and weather updates.
- **Verification**: Successful "REQUEST" and "LOAD" of a remote flight plan.

### PHASE 18: HOLDS & PROCEDURES (Beta Lead)
- **Goal**: Complex navigation.
- **Task**: ARINC 424 Hold types (HM, HA, HF) including race-track patterns and time/distance terminations.
- **Verification**: Procedural turns followed with precise bank-angle limits.

### PHASE 19: ND ADVANCED MODES (Gamma Lead)
- **Goal**: Display modes.
- **Task**: ROSE (ILS, VOR, NAV), ARC, and PLAN modes implementation with correct scaling.
- **Verification**: Symbol orientation and data scaling match Airbus manuals.

### PHASE 20: ENGINE LOGGING & DIAGNOSTICS (Alpha Lead)
- **Goal**: DO-160 Compliance support.
- **Task**: Implement a logging subsystem that tracks Leap-1A health parameters (EGT, Vib, Pressure) for telemetry.
- **Verification**: Log data persists and is readable by the Instructor station.

### PHASE 21: MISSION SCENARIOS (Alpha Lead)
- **Goal**: Training versatility.
- **Task**: Implement a scenario loader for weight/balance errors, engine failures, and nav-sensor drift.
- **Verification**: Scenario triggers cause appropriate FMS "ALERTS" and ECAM warnings.

### PHASE 22: FAILURE & REDUNDANCY (Beta Lead)
- **Goal**: Robustness.
- **Task**: Dual FMGEC failure logic, independent mode, and sensor reversion.
- **Verification**: FMS switches to "Independent Mode" upon loss of cross-talk.

### PHASE 23: INTEGRATED VERIFICATION (Gamma Lead)
- **Goal**: System safety.
- **Task**: Run automated SIT (System Integration Tests) across all agents.
- **Verification**: 100% pass rate on certification-grade test cases.

### PHASE 24: DOCUMENTATION & USER MANUALS (Gamma Lead)
- **Goal**: Deliverables.
- **Task**: Generate DO-178C Technical Manuals and FMS Pilot's Handbook.
- **Verification**: All documentation reviewed for FAA DGCA compliance.

### PHASE 25: FINAL DELIVERY & CERTIFICATION READY (Gamma Lead)
- **Goal**: Project Sign-off.
- **Task**: Final binary packaging and deployment of the "Gold Master" build.
- **Verification**: System accepted for use in Level D flight simulators.

---

## 5. TECHNICAL ARCHITECTURE CLARIFICATION (FOR AGENTS)

- **Memory Management**: Strictly no manual `new`/`delete`. Use `unique_ptr` and `shared_ptr`.
- **Concurrency**: Use Lock-free queues for data passing between the Guidance Thread (Beta) and UI Thread (Gamma).
- **Testing**: Every class in the `Guidance` module MUST have a corresponding Unit Test with MC/DC coverage.
- **UI Styling**: Use a centralized `AviationStyles.qml` for all color and font constants to ensure cockpit uniformity.
- **Compliance Tooling**: Use `AddressSanitizer` (ASan) and `ThreadSanitizer` (TSan) during development to catch memory/threading issues before they reach Phase 23.
