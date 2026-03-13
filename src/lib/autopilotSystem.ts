/**
 * Autopilot System for A320neo FMS Trainer
 * Implements all autopilot modes with realistic A320neo behavior
 */

export type AutopilotMode =
    | 'OFF'
    | 'HDG' // Heading mode
    | 'TRK' // Track mode
    | 'NAV' // Navigation mode (LNAV)
    | 'LOC' // Localizer mode
    | 'APP' // Approach mode (LOC + G/S)
    | 'LAND' // Land mode (autoland)
    | 'GA'; // Go-around mode

export type VerticalMode =
    | 'OFF'
    | 'ALT' // Altitude hold
    | 'ALT_CAPTURE' // Altitude capture
    | 'VS' // Vertical speed
    | 'FPA' // Flight path angle
    | 'CLB' // Climb mode
    | 'DES' // Descent mode
    | 'GS' // Glideslope
    | 'FLARE'; // Flare mode

export type AutoThrustMode =
    | 'OFF'
    | 'TOGA' // Takeoff/Go-around
    | 'FLX' // Flex takeoff
    | 'MCT' // Maximum continuous thrust
    | 'CLB' // Climb
    | 'CRUISE' // Cruise
    | 'IDLE' // Idle
    | 'SPEED' // Speed hold
    | 'MACH'; // Mach hold

export interface AutopilotState {
    // Engagement
    ap1Engaged: boolean;
    ap2Engaged: boolean;
    fdEngaged: boolean;
    athrEngaged: boolean;

    // Lateral modes
    lateralMode: AutopilotMode;
    lateralArmed: AutopilotMode | null;

    // Vertical modes
    verticalMode: VerticalMode;
    verticalArmed: VerticalMode | null;

    // Auto-thrust
    autoThrustMode: AutoThrustMode;

    // Target values
    targetAltitude: number;
    targetSpeed: number;
    targetMach: number;
    targetHeading: number;
    targetVerticalSpeed: number;
    targetFPA: number;

    // Constraints
    speedConstraint: number | null;
    altitudeConstraint: number | null;

    // Status
    isApproachActive: boolean;
    isLandModeActive: boolean;
    isGoAroundActive: boolean;
}

export const DEFAULT_AUTOPILOT_STATE: AutopilotState = {
    ap1Engaged: false,
    ap2Engaged: false,
    fdEngaged: false,
    athrEngaged: false,
    lateralMode: 'OFF',
    lateralArmed: null,
    verticalMode: 'OFF',
    verticalArmed: null,
    autoThrustMode: 'OFF',
    targetAltitude: 10000,
    targetSpeed: 250,
    targetMach: 0.78,
    targetHeading: 0,
    targetVerticalSpeed: 0,
    targetFPA: 0,
    speedConstraint: null,
    altitudeConstraint: null,
    isApproachActive: false,
    isLandModeActive: false,
    isGoAroundActive: false,
};

export class AutopilotSystem {
    private state: AutopilotState;
    private updateCallback?: (state: AutopilotState) => void;

    constructor(initialState: AutopilotState = DEFAULT_AUTOPILOT_STATE) {
        this.state = { ...initialState };
    }

    public onUpdate(callback: (state: AutopilotState) => void) {
        this.updateCallback = callback;
    }

    private notifyUpdate() {
        if (this.updateCallback) {
            this.updateCallback({ ...this.state });
        }
    }

    // Engagement methods
    public engageAP1() {
        if (this.state.fdEngaged) {
            this.state.ap1Engaged = true;
            this.notifyUpdate();
        }
    }

    public disengageAP1() {
        this.state.ap1Engaged = false;
        this.notifyUpdate();
    }

    public engageAP2() {
        if (this.state.fdEngaged && this.state.ap1Engaged) {
            this.state.ap2Engaged = true;
            this.notifyUpdate();
        }
    }

    public disengageAP2() {
        this.state.ap2Engaged = false;
        this.notifyUpdate();
    }

    public toggleFD() {
        this.state.fdEngaged = !this.state.fdEngaged;
        if (!this.state.fdEngaged) {
            this.disengageAP1();
            this.disengageAP2();
        }
        this.notifyUpdate();
    }

    public toggleATHR() {
        this.state.athrEngaged = !this.state.athrEngaged;
        if (!this.state.athrEngaged) {
            this.state.autoThrustMode = 'OFF';
        }
        this.notifyUpdate();
    }

    // Lateral mode methods
    public setHDGMode(heading?: number) {
        this.state.lateralMode = 'HDG';
        if (heading !== undefined) {
            this.state.targetHeading = heading;
        }
        this.notifyUpdate();
    }

    public setNAVMode() {
        this.state.lateralMode = 'NAV';
        this.notifyUpdate();
    }

    public setLOCMode() {
        this.state.lateralArmed = 'LOC';
        this.notifyUpdate();
    }

    public setAPPMode() {
        this.state.lateralArmed = 'APP';
        this.state.verticalArmed = 'GS';
        this.state.isApproachActive = true;
        this.notifyUpdate();
    }

    // Vertical mode methods
    public setALTMode(altitude?: number) {
        this.state.verticalMode = 'ALT';
        if (altitude !== undefined) {
            this.state.targetAltitude = altitude;
        }
        this.notifyUpdate();
    }

    public setVSMode(verticalSpeed?: number) {
        this.state.verticalMode = 'VS';
        if (verticalSpeed !== undefined) {
            this.state.targetVerticalSpeed = verticalSpeed;
        }
        this.notifyUpdate();
    }

    public setFPAMode(fpa?: number) {
        this.state.verticalMode = 'FPA';
        if (fpa !== undefined) {
            this.state.targetFPA = fpa;
        }
        this.notifyUpdate();
    }

    // Auto-thrust methods
    public setTOGAMode() {
        this.state.autoThrustMode = 'TOGA';
        this.state.athrEngaged = true;
        this.notifyUpdate();
    }

    public setCLBMode() {
        this.state.autoThrustMode = 'CLB';
        this.state.athrEngaged = true;
        this.notifyUpdate();
    }

    public setSPEEDMode(speed?: number) {
        this.state.autoThrustMode = 'SPEED';
        this.state.athrEngaged = true;
        if (speed !== undefined) {
            this.state.targetSpeed = speed;
        }
        this.notifyUpdate();
    }

    public setMACHMode(mach?: number) {
        this.state.autoThrustMode = 'MACH';
        this.state.athrEngaged = true;
        if (mach !== undefined) {
            this.state.targetMach = mach;
        }
        this.notifyUpdate();
    }

    // Update methods
    public updateTargetAltitude(altitude: number) {
        this.state.targetAltitude = altitude;
        this.notifyUpdate();
    }

    public updateTargetSpeed(speed: number) {
        this.state.targetSpeed = speed;
        this.notifyUpdate();
    }

    public updateTargetHeading(heading: number) {
        this.state.targetHeading = heading % 360;
        this.notifyUpdate();
    }

    public updateTargetVS(vs: number) {
        this.state.targetVerticalSpeed = Math.max(-6000, Math.min(6000, vs));
        this.notifyUpdate();
    }

    // Get state
    public getState(): AutopilotState {
        return { ...this.state };
    }

    // Calculate flight director commands
    public calculateFDCommands(currentState: {
        altitude: number;
        speed: number;
        heading: number;
        pitch: number;
        roll: number;
    }): { targetPitch: number; targetRoll: number } {
        let targetPitch = 0;
        let targetRoll = 0;

        // Lateral (roll) commands
        if (this.state.lateralMode === 'HDG') {
            const headingError = this.normalizeHeading(
                this.state.targetHeading - currentState.heading
            );
            targetRoll = Math.max(-30, Math.min(30, headingError * 0.5));
        } else if (this.state.lateralMode === 'NAV') {
            // Simplified NAV mode - would use actual route in production
            targetRoll = 0;
        }

        // Vertical (pitch) commands
        if (this.state.verticalMode === 'ALT') {
            const altError = this.state.targetAltitude - currentState.altitude;
            targetPitch = Math.max(-10, Math.min(10, altError * 0.01));
        } else if (this.state.verticalMode === 'VS') {
            // Convert VS to pitch (simplified)
            targetPitch = this.state.targetVerticalSpeed / 500;
            targetPitch = Math.max(-10, Math.min(15, targetPitch));
        }

        return { targetPitch, targetRoll };
    }

    private normalizeHeading(heading: number): number {
        while (heading > 180) heading -= 360;
        while (heading < -180) heading += 360;
        return heading;
    }
}

// Singleton instance
export const autopilotSystem = new AutopilotSystem();
