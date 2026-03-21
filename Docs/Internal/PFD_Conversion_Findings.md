# PFD Code Conversion Findings
**Date:** 12/02/2026
**Author:** Pradum Behl

## Status Overview
During the conversion of the Primary Flight Display (PFD) from TypeScript/React to Qt/QML, several discrepancies and challenges were identified.

## Discrepancies Identified

1.  **Coordinate System Mismatch**:
    -   HTML Canvas uses top-left origin (Y-down).
    -   OpenGL/Qt 3D often uses bottom-left or center origin depending on projection.
    -   *Impact*: Initial pitch ladder rendering was inverted.

2.  **Text Rendering**:
    -   SVG text elements in React allowed for easy scaling without artifacting.
    -   QML `Text` element requires `FontLoader` for specific avionics fonts to match the exact look.
    -   *Action*: Integrated "Honeywell_MCDU.ttf".

3.  **Performance on Updates**:
    -   React `useEffect` loop for 60FPS caused GC stutter.
    -   QML `FrameAnimation` provides smooth 60FPS but requires logic decoupling.

## Resolution Plan
-   Refactor the Pitch Ladder component to use `GLSL` shader instancing for maximum performance.
-   Move air data calculations to C++ backend (`AirDataComputer` class) to offload the UI thread.
-   Verify all color codes against the Airbus standard (e.g., specific cyan for Flight Director).
