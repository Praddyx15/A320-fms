import React from 'react';
import { useFMSStore } from '@/state/store';

interface FlightDirectorProps {
    width: number;
    height: number;
    centerX: number;
    centerY: number;
}

export const FlightDirectorBars: React.FC<FlightDirectorProps> = ({
    width,
    height,
    centerX,
    centerY
}) => {
    const { controlsState } = useFMSStore();

    if (!controlsState.fdActive) {
        return null;
    }

    // Calculate FD commands based on autopilot modes
    const calculateFDCommands = () => {
        let targetPitch = 0;
        let targetRoll = 0;

        // Vertical (Pitch) Commands
        if (controlsState.verticalMode === 'ALT') {
            const altError = controlsState.selectedAltitude - controlsState.altitude;
            targetPitch = Math.max(-10, Math.min(10, altError * 0.01));
        } else if (controlsState.verticalMode === 'VS') {
            targetPitch = controlsState.selectedVS / 500;
            targetPitch = Math.max(-10, Math.min(15, targetPitch));
        } else if (controlsState.verticalMode === 'ALT_CAPTURE') {
            const altError = controlsState.selectedAltitude - controlsState.altitude;
            targetPitch = Math.max(-5, Math.min(5, altError * 0.02));
        }

        // Lateral (Roll) Commands
        if (controlsState.lateralMode === 'HDG') {
            let headingError = controlsState.selectedHeading - controlsState.heading;
            // Normalize to -180 to +180
            while (headingError > 180) headingError -= 360;
            while (headingError < -180) headingError += 360;
            targetRoll = Math.max(-30, Math.min(30, headingError * 0.5));
        } else if (controlsState.lateralMode === 'NAV') {
            // Simplified NAV mode - would use actual route in production
            targetRoll = 0;
        } else if (controlsState.lateralMode === 'LOC') {
            // Simplified LOC mode
            targetRoll = 0;
        }

        return { targetPitch, targetRoll };
    };

    const { targetPitch, targetRoll } = calculateFDCommands();

    // Convert pitch/roll to pixel positions
    const pitchScale = 3; // pixels per degree
    const rollScale = 2; // pixels per degree

    const fdPitchOffset = -targetPitch * pitchScale;
    const fdRollOffset = targetRoll * rollScale;

    // FD bar dimensions
    const fdBarWidth = 120;
    const fdBarHeight = 4;
    const fdBarGap = 20;

    return (
        <g className="flight-director">
            {/* Pitch Bar (Horizontal) */}
            <rect
                x={centerX - fdBarWidth / 2}
                y={centerY + fdPitchOffset - fdBarHeight / 2}
                width={fdBarWidth}
                height={fdBarHeight}
                fill="#00ff00"
                opacity="0.9"
            />

            {/* Roll Bars (Vertical) */}
            {/* Left Bar */}
            <rect
                x={centerX - fdBarGap - fdBarHeight / 2 + fdRollOffset}
                y={centerY - 40}
                width={fdBarHeight}
                height={80}
                fill="#00ff00"
                opacity="0.9"
            />

            {/* Right Bar */}
            <rect
                x={centerX + fdBarGap - fdBarHeight / 2 + fdRollOffset}
                y={centerY - 40}
                width={fdBarHeight}
                height={80}
                fill="#00ff00"
                opacity="0.9"
            />

            {/* FD Indicator Text */}
            <text
                x={centerX - 60}
                y={20}
                fill="#00ff00"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="bold"
            >
                FD
            </text>

            {/* Debug Info (optional - can be removed) */}
            {process.env.NODE_ENV === 'development' && (
                <>
                    <text
                        x={10}
                        y={height - 40}
                        fill="#00ffff"
                        fontSize="10"
                        fontFamily="monospace"
                    >
                        FD Pitch: {targetPitch.toFixed(1)}°
                    </text>
                    <text
                        x={10}
                        y={height - 25}
                        fill="#00ffff"
                        fontSize="10"
                        fontFamily="monospace"
                    >
                        FD Roll: {targetRoll.toFixed(1)}°
                    </text>
                </>
            )}
        </g>
    );
};
