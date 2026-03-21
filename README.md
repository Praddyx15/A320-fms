# Airbus A320neo FMS Trainer

[![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/react-%2320232a.svg?style=flat&logo=react&logoColor=%2361DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/zustand-%23000000.svg?style=flat&logo=zustand&logoColor=white)](https://github.com/pmndrs/zustand)
[![Electron](https://img.shields.io/badge/electron-%232B2E3A.svg?style=flat&logo=electron&logoColor=white)](https://www.electronjs.org/)

A professional, high-fidelity Airbus A320neo Flight Management System (FMS) trainer. Designed for pilots and aviation enthusiasts to practice MCDU programming, autopilot management, and flight deck procedures in a desktop-compatible web environment.

## 🚀 Key Features

### 🖥️ High-Fidelity Glass Cockpit
- **PFD (Primary Flight Display)**: Detailed attitude indicator, speed/altitude tapes, FMA (Flight Mode Annunciator), and V-speed bugs.
- **ND (Navigation Display)**: Supports ROSE, ARC, NAV, and PLAN modes with weather, terrain, and traffic overlays.
- **MCDU (Multipurpose Control and Display Unit)**: Fully functional scratchpad, LSK (Line Select Key) interaction, and deterministic logic for INIT, F-PLN, and PERF pages.
- **FCU (Flight Control Unit)**: Complete control over managed and selected modes for HDG, SPD, and ALT.

### 🎓 Training & Certification
- **A320neo Training Mode**: Guided tutorials for standard operating procedures.
- **Certification Exams**: Timed proficiency tests to validate simulator mastery.
- **Deterministic Simulation**: Real-time physics engine calculating thrust, drag, and atmospheric conditions.

### 🛠️ Professional Architecture
- **Global State Management**: Powered by Zustand for zero-latency UI updates.
- **Domain-Driven Design**: Clean separation between simulation logic, UI displays, and external services.
- **Cross-Platform Support**: Built with Vite and Electron for web and native desktop performance.

## 📂 Project Structure

- `src/components`: Domain-specific UI components (displays, instruments, overhead).
- `src/state`: Centralized Zustand stores for flight data and layout management.
- `src/hooks`: Simulation engine hooks (`usePhysicsSim`, `useTelemetrySim`).
- `src/services`: Database and WebSocket integrations.
- `Docs/`: Comprehensive technical documentation.

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- npm or bun

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Running as Desktop App
To launch the Electron wrapper:
```bash
npm run electron:dev
```

## 📖 Documentation
Detailed technical specifications are available in the `Docs/` directory:
- [System Architecture](Docs/architecture.md)
- [Data Schema](Docs/schema.md)
- [Data Flow](Docs/data-flow.md)

## ⚖️ License
This project is for training and educational purposes only. Not for use in actual flight operations.
