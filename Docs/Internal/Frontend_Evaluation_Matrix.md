# Consolidated Evaluation Matrix: TS/HTML to QML
**Date:** 11/02/2026
**Author:** Pradum Behl

## User Interface Modules

| Module | current (TS/React) | Target (QML) | Complexity | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **MCDU** | CSS Grid + Flexbox | `GridLayout` + `Repeater` | Low | High |
| **PFD** | Canvas API / SVG | `swis-gl` / `QQuickPaintedItem` | High | Critical |
| **ND** | Canvas API (2D) | `QtLocation` + Map Plugin | High | Critical |
| **EICAS** | DIVs + CSS updates | `Item` + Property Bindings | Medium | High |
| **FCU** | HTML Inputs | Custom QML Controls | Low | Medium |

## Logic Conversion

| Component | Logic Source | Target Implementation | Notes |
| :--- | :--- | :--- | :--- |
| **Flight Plan** | Redux Store | C++ Model (`QAbstractListModel`) | Needs careful memory mapping. |
| **Waypoints** | JSON Array | `QVector<Waypoint*>` | Direct pointer access for performance. |
| **Physics** | Simple JS Math | Bullet Physics (C++) | Bridge via `Q_PROPERTY`. |

## Migration Strategy
1.  **Phase 1**: Migrate MCDU layout (completed).
2.  **Phase 2**: Port PFD rendering logic (in progress).
3.  **Phase 3**: Backend data schema alignment (ongoing).
