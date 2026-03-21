# Data Flow Schematic - FMS Trainer

This document maps the flow of data across the systems, from raw physics calculations to high-fidelity UI displays.

## 1. Simulation Data Flow (Telemetry)

Telemtry data is updated at high frequency (60Hz) via the `usePhysicsSim` and `useTelemetrySim` hooks.

```mermaid
sequenceDiagram
    participant P as Physics Hook (60Hz)
    participant S as Zustand Store
    participant D as Displays (PFD/ND)
    participant R as Record Service

    P->>S: Update ias, alt, pitch, roll
    S->>D: Trigger Re-render (atomic select)
    S->>R: Add Snapshot (1Hz)
    R->>S: Push to replayBuffer
```

## 2. User Input Flow (FMS/FCU)

Handles user interaction with physical controls and the flight management computer.

```mermaid
graph LR
    Input[Physical Interaction]
    Store[useFMSStore]
    AP[Autopilot Logic]
    Physics[Physics Sim]

    Input -->|Action| Store
    Store -->|New Targets| AP
    AP -->|Control Surface Adjustments| Physics
    Physics -->|Updated Telemetry| Store
```

## 3. MCDU Logic Flow

MCDU logic involves scratchpad validation and line-select-key (LSK) actions.

1. **User Types**: Input is echoed to the `scratchpad` state.
2. **LSK Press**: `handleLSK` is triggered.
3. **Validation**: Script checks if the scratchpad content is valid for the target field (e.g., ICAO format).
4. **State Commit**: If valid, the field is updated; if not, `scratchpadError` is triggered.
```
