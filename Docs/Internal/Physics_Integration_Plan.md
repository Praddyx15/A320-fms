# Bullet Physics Integration Plan
**Date:** 13/02/2026
**Author:** Pradum Behl

## Objective
Integrate Bullet Physics engine to provide professional, aviation-grade kinematics for the FMS Trainer, replacing simple JavaScript-based approximations.

## Architecture

1.  **Core Module**: `PhysicsEngine` (C++ class).
    -   Wraps `btDiscreteDynamicsWorld`.
    -   Manages `btRigidBody` instances for aircraft CG and landing gear.
2.  **State Synchronization**:
    -   Physics tick (60Hz) decoupled from rendering (variable).
    -   State updates pushed to QML via signals: `physicsUpdated(pitch, roll, yaw, altitude)`.
3.  **Aerodynamics Model**:
    -   Custom force generator applying lift/drag equations to the Bullet rigid body.
    -   Inputs: Airspeed, Angle of Attack, Flap position.

## Integration Steps

1.  **Dependency**: Link `Bullet3` static libraries in `CMakeLists.txt`.
2.  **Initialization**:
    ```cpp
    // Stub
    collisionConfiguration = new btDefaultCollisionConfiguration();
    dispatcher = new btCollisionDispatcher(collisionConfiguration);
    solver = new btSequentialImpulseConstraintSolver;
    dynamicsWorld = new btDiscreteDynamicsWorld(dispatcher, broadphase, solver, collisionConfiguration);
    ```
3.  **QML Exposure**:
    -   Register `PhysicsController` as a singleton.
    -   Bind PFD attitude indicator directly to `PhysicsController.pitch` and `PhysicsController.roll`.

## Status
-   Preliminary plan outlined.
-   Library evaluation complete.
-   Implementation scheduled for next sprint.
