# System Architecture - FMS Trainer

This document outlines the high-level architecture of the FMS Trainer system, detailing the interactions between the simulation core, UI display engine, and state management.

## Component Overview

The system is built as a highly modularized React application, designed to handle real-time flight simulation telemetry and complex FMS logic.

```mermaid
graph TD
    User([User])
    UI[UI Display Engine - React]
    State[Global State - Zustand]
    Physics[Physics/Logic Hooks]
    DB[(Supabase/Local Storage)]
    Electron[Electron Shell]

    User <-->|Interaction| UI
    UI <-->|Updates| State
    State <-->|State Pull/Push| Physics
    Physics -->|Telemetry Updates| State
    State <-->|Persistance| DB
    Electron --- UI
```

### 1. UI Display Engine (React)
- **Displays**: PFD (Primary Flight Display), ND (Navigation Display), MCDU (Multipurpose Control and Display Unit).
- **Controls**: FCU (Flight Control Unit), Pedestal, Overhead.
- **Components**: Atomic UI components (shadcn/ui) and domain-specific instruments.

### 2. State Management (Zustand)
- **Centralized Store**: `useFMSStore` serves as the single source of truth for all flight data, controls, and system states.
- **Determinism**: State transitions are handled through predefined actions to ensure deterministic behavior across the simulator.

### 3. Simulation Core (Hooks & Logic)
- **usePhysicsSim**: Real-time calculation of aircraft attitude, speed, and altitude based on thrust, drag, and weight.
- **useTelemetrySim**: Simulates sensor data and system status updates.
- **Autopilot System**: Complex logic layer that translates FCU/MCDU targets into flight commands.

### 4. Persistence & Integration
- **Supabase**: Handles user sessions, telemetry recording, and exam results.
- **Electron**: Provides a desktop wrapper for better performance and hardware integration possibilities.
```
