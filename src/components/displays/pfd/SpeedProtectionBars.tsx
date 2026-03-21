/**
 * SpeedProtectionBars - Aviation-accurate speed protection visualization
 * 
 * Based on FlyByWire aircraft-master SpeedIndicator.tsx (1,401 lines)
 * Implements A320 speed protection bars per FCOM specifications:
 * 
 * - VMax bar (red/amber barber pole) - Maximum operating speed
 * - VAlphaProt bar (black/amber strip) - Alpha protection speed
 * - VStallWarn bar (red strip) - Stall warning speed
 * - VLs bar (amber line) - Lowest selectable speed
 * - VAlphaMax bar (red) - Alpha max speed
 * 
 * @module components/displays/pfd
 */

import React, { useMemo } from 'react';
import { useFMSStore } from '@/state/store';

interface SpeedProtectionBarsProps {
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    minSpeed: number;
    maxSpeed: number;
}

// Constants from FlyByWire SpeedIndicator.tsx
const ValueSpacing = 10;
const DistanceSpacing = 10;
const DisplayRange = 42;

/**
 * Calculate Y position on speed tape for a given speed
 * Matches FlyByWire getSpeedTapeOffset calculation
 */
const getSpeedTapeOffset = (speed: number, currentSpeed: number): number => {
    return ((currentSpeed - speed) * DistanceSpacing) / ValueSpacing;
};

/**
 * VMaxBar - Red/amber barber pole for maximum operating speed
 * Shows VMO/MMO limit with distinctive barber pole pattern
 */
const VMaxBar: React.FC<{
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    currentSpeed: number;
    vMax: number;
    minSpeed: number;
    maxSpeed: number;
}> = ({ speedTapeX, speedTapeY, speedTapeHeight, currentSpeed, vMax, minSpeed, maxSpeed }) => {
    // Calculate position - bar extends from VMax to top of tape
    const vMaxOffset = getSpeedTapeOffset(vMax, currentSpeed);
    const centerY = speedTapeY + speedTapeHeight / 2;
    const vMaxY = centerY - vMaxOffset;

    // Only show if VMax is within visible range
    if (vMax < minSpeed - DisplayRange || vMax > maxSpeed + DisplayRange) {
        return null;
    }

    // Barber pole pattern dimensions
    const barWidth = 8;
    const stripeAngle = 45;

    return (
        <g className="vmax-bar">
            {/* Barber pole pattern from VMax to top */}
            <defs>
                <pattern
                    id="barberPolePattern"
                    patternUnits="userSpaceOnUse"
                    width="10"
                    height="10"
                    patternTransform={`rotate(${stripeAngle})`}
                >
                    <rect width="5" height="10" fill="#ff0000" />
                    <rect x="5" width="5" height="10" fill="#ffbf00" />
                </pattern>
            </defs>

            <rect
                x={speedTapeX + 35}
                y={speedTapeY}
                width={barWidth}
                height={Math.max(0, vMaxY - speedTapeY)}
                fill="url(#barberPolePattern)"
                opacity={0.9}
            />

            {/* VMax marker line */}
            <line
                x1={speedTapeX + 35}
                y1={vMaxY}
                x2={speedTapeX + 45}
                y2={vMaxY}
                stroke="#ff0000"
                strokeWidth="2"
            />
        </g>
    );
};

/**
 * VAlphaProtBar - Black/amber strip for alpha protection
 * Shows speed at which alpha protection activates (normal law only)
 */
const VAlphaProtBar: React.FC<{
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    currentSpeed: number;
    vAlphaProt: number;
    vAlphaMax: number;
    normalLawActive: boolean;
}> = ({ speedTapeX, speedTapeY, speedTapeHeight, currentSpeed, vAlphaProt, vAlphaMax, normalLawActive }) => {
    // Only show in normal law
    if (!normalLawActive) {
        return null;
    }

    const centerY = speedTapeY + speedTapeHeight / 2;
    const vAlphaProtOffset = getSpeedTapeOffset(vAlphaProt, currentSpeed);
    const vAlphaMaxOffset = getSpeedTapeOffset(vAlphaMax, currentSpeed);

    const vAlphaProtY = centerY - vAlphaProtOffset;
    const vAlphaMaxY = centerY - vAlphaMaxOffset;

    // Calculate bar height (from VAlphaProt to VAlphaMax)
    const barHeight = vAlphaMaxY - vAlphaProtY;

    // Only show if within display range
    if (currentSpeed - vAlphaProt > DisplayRange) {
        return null;
    }

    return (
        <g className="valpha-prot-bar">
            {/* Black/amber alternating pattern */}
            <defs>
                <pattern
                    id="alphaProtPattern"
                    patternUnits="userSpaceOnUse"
                    width="4"
                    height="8"
                >
                    <rect width="4" height="4" fill="#000000" />
                    <rect y="4" width="4" height="4" fill="#ffbf00" />
                </pattern>
            </defs>

            <rect
                x={speedTapeX + 35}
                y={Math.min(vAlphaProtY, speedTapeY + speedTapeHeight)}
                width={6}
                height={Math.min(Math.max(0, barHeight), speedTapeHeight)}
                fill="url(#alphaProtPattern)"
            />
        </g>
    );
};

/**
 * VAlphaMaxBar - Solid red bar for alpha max
 * Shows stick shaker activation speed
 */
const VAlphaMaxBar: React.FC<{
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    currentSpeed: number;
    vAlphaMax: number;
    normalLawActive: boolean;
}> = ({ speedTapeX, speedTapeY, speedTapeHeight, currentSpeed, vAlphaMax, normalLawActive }) => {
    if (!normalLawActive) {
        return null;
    }

    const centerY = speedTapeY + speedTapeHeight / 2;
    const vAlphaMaxOffset = getSpeedTapeOffset(vAlphaMax, currentSpeed);
    const vAlphaMaxY = centerY - vAlphaMaxOffset;

    // Only show if within display range
    if (currentSpeed - vAlphaMax > DisplayRange) {
        return null;
    }

    // Bar extends from VAlphaMax to bottom of tape
    const barHeight = speedTapeY + speedTapeHeight - vAlphaMaxY;

    return (
        <rect
            x={speedTapeX + 35}
            y={vAlphaMaxY}
            width={6}
            height={Math.max(0, barHeight)}
            fill="#ff0000"
            opacity={0.9}
            className="valpha-max-bar"
        />
    );
};

/**
 * VStallWarnBar - Red strip for stall warning (alternate law)
 * Replaces VAlphaProt/VAlphaMax in alternate/direct law
 */
const VStallWarnBar: React.FC<{
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    currentSpeed: number;
    vStallWarn: number;
    normalLawActive: boolean;
}> = ({ speedTapeX, speedTapeY, speedTapeHeight, currentSpeed, vStallWarn, normalLawActive }) => {
    // Only show in alternate/direct law
    if (normalLawActive) {
        return null;
    }

    const centerY = speedTapeY + speedTapeHeight / 2;
    const vStallWarnOffset = getSpeedTapeOffset(vStallWarn, currentSpeed);
    const vStallWarnY = centerY - vStallWarnOffset;

    // Only show if within display range
    if (currentSpeed - vStallWarn > DisplayRange) {
        return null;
    }

    // Bar extends from VStallWarn to bottom of tape
    const barHeight = speedTapeY + speedTapeHeight - vStallWarnY;

    return (
        <rect
            x={speedTapeX + 35}
            y={vStallWarnY}
            width={6}
            height={Math.max(0, barHeight)}
            fill="#ff0000"
            opacity={0.9}
            className="vstall-warn-bar"
        />
    );
};

/**
 * VLsBar - Amber line for lowest selectable speed
 * Extends from VLs to alpha protection speed
 */
const VLsBar: React.FC<{
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    currentSpeed: number;
    vLs: number;
    vAlphaProt: number;
    vStallWarn: number;
    normalLawActive: boolean;
}> = ({ speedTapeX, speedTapeY, speedTapeHeight, currentSpeed, vLs, vAlphaProt, vStallWarn, normalLawActive }) => {
    const centerY = speedTapeY + speedTapeHeight / 2;
    const vLsOffset = getSpeedTapeOffset(vLs, currentSpeed);
    const vLsY = centerY - vLsOffset;

    // Target speed depends on law
    const targetSpeed = normalLawActive ? vAlphaProt : vStallWarn;
    const targetOffset = getSpeedTapeOffset(targetSpeed, currentSpeed);
    const targetY = centerY - targetOffset;

    // Bar height from VLs to target
    const barHeight = targetY - vLsY;

    // Only show if VLs is valid
    if (vLs <= 0) {
        return null;
    }

    return (
        <g className="vls-bar">
            {/* Amber vertical line */}
            <line
                x1={speedTapeX + 37}
                y1={vLsY}
                x2={speedTapeX + 37}
                y2={vLsY + barHeight}
                stroke="#ffbf00"
                strokeWidth="2"
            />

            {/* VLs marker (short horizontal line) */}
            <line
                x1={speedTapeX + 35}
                y1={vLsY}
                x2={speedTapeX + 40}
                y2={vLsY}
                stroke="#ffbf00"
                strokeWidth="2"
            />
        </g>
    );
};

/**
 * GreenDotBug - Green dot for best L/D speed in clean config
 */
const GreenDotBug: React.FC<{
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    currentSpeed: number;
    greenDot: number;
    minSpeed: number;
    maxSpeed: number;
}> = ({ speedTapeX, speedTapeY, speedTapeHeight, currentSpeed, greenDot, minSpeed, maxSpeed }) => {
    // Only show if green dot is within visible range
    if (greenDot < minSpeed - DisplayRange / 2 || greenDot > maxSpeed + DisplayRange / 2 || greenDot <= 0) {
        return null;
    }

    const centerY = speedTapeY + speedTapeHeight / 2;
    const offset = getSpeedTapeOffset(greenDot, currentSpeed);
    const y = centerY - offset;

    return (
        <circle
            cx={speedTapeX + 45}
            cy={y}
            r={4}
            fill="none"
            stroke="#00ff00"
            strokeWidth="2"
            className="green-dot-bug"
        />
    );
};

/**
 * FlapSpeedBugs - F and S speed markers
 */
const FlapSpeedBugs: React.FC<{
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    currentSpeed: number;
    slatRetract: number;
    flapRetract: number;
    minSpeed: number;
    maxSpeed: number;
}> = ({ speedTapeX, speedTapeY, speedTapeHeight, currentSpeed, slatRetract, flapRetract, minSpeed, maxSpeed }) => {
    const centerY = speedTapeY + speedTapeHeight / 2;

    const bugs = [
        { speed: slatRetract, label: 'S', color: '#00ff00' },
        { speed: flapRetract, label: 'F', color: '#00ff00' },
    ];

    return (
        <g className="flap-speed-bugs">
            {bugs.map(({ speed, label, color }) => {
                if (speed <= 0 || speed < minSpeed - DisplayRange / 2 || speed > maxSpeed + DisplayRange / 2) {
                    return null;
                }

                const offset = getSpeedTapeOffset(speed, currentSpeed);
                const y = centerY - offset;

                return (
                    <g key={label}>
                        <line
                            x1={speedTapeX + 35}
                            y1={y}
                            x2={speedTapeX + 42}
                            y2={y}
                            stroke={color}
                            strokeWidth="2"
                        />
                        <text
                            x={speedTapeX + 48}
                            y={y + 4}
                            fill={color}
                            fontSize="11"
                            fontFamily="monospace"
                            fontWeight="bold"
                        >
                            {label}
                        </text>
                    </g>
                );
            })}
        </g>
    );
};

/**
 * VFeNextMarker - Next flap extension speed limit
 */
const VFeNextMarker: React.FC<{
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    currentSpeed: number;
    vFeNext: number;
    minSpeed: number;
    maxSpeed: number;
}> = ({ speedTapeX, speedTapeY, speedTapeHeight, currentSpeed, vFeNext }) => {
    if (vFeNext <= 0) {
        return null;
    }

    const centerY = speedTapeY + speedTapeHeight / 2;
    const offset = getSpeedTapeOffset(vFeNext, currentSpeed);
    const y = centerY - offset;

    return (
        <g className="vfe-next-marker">
            <line
                x1={speedTapeX + 35}
                y1={y}
                x2={speedTapeX + 42}
                y2={y}
                stroke="#ffbf00"
                strokeWidth="2"
            />
            <line
                x1={speedTapeX + 35}
                y1={y + 3}
                x2={speedTapeX + 42}
                y2={y + 3}
                stroke="#ffbf00"
                strokeWidth="1"
            />
        </g>
    );
};

/**
 * SpeedProtectionBars - Main component combining all speed protection elements
 * 
 * Renders aviation-accurate speed protection bars on the PFD speed tape:
 * - VMax bar (red/amber barber pole)
 * - VAlphaProt bar (black/amber in normal law)
 * - VAlphaMax bar (red in normal law)
 * - VStallWarn bar (red in alternate/direct law)
 * - VLs bar (amber line)
 * - Green dot bug
 * - F/S speed bugs
 * - VFe next marker
 */
export const SpeedProtectionBars: React.FC<SpeedProtectionBarsProps> = ({
    speedTapeX,
    speedTapeY,
    speedTapeHeight,
    minSpeed,
    maxSpeed
}) => {
    const { controlsState, flightPhase } = useFMSStore();
    const currentSpeed = controlsState.ias;

    // Extract speed protection values from store
    const {
        vLs,
        vMax,
        vAlphaProt,
        vAlphaMax,
        vStallWarn,
        greenDot,
        slatRetract,
        flapRetract,
        vFeNext,
        normalLawActive
    } = controlsState;

    // Memoize calculations
    const showCleanConfigBugs = useMemo(() => {
        // Show green dot, F, S only in specific phases
        return ['climb', 'cruise', 'descent', 'approach'].includes(flightPhase);
    }, [flightPhase]);

    return (
        <g className="speed-protection-bars">
            {/* VMax bar (always visible) */}
            <VMaxBar
                speedTapeX={speedTapeX}
                speedTapeY={speedTapeY}
                speedTapeHeight={speedTapeHeight}
                currentSpeed={currentSpeed}
                vMax={vMax}
                minSpeed={minSpeed}
                maxSpeed={maxSpeed}
            />

            {/* Alpha protection (normal law only) */}
            <VAlphaProtBar
                speedTapeX={speedTapeX}
                speedTapeY={speedTapeY}
                speedTapeHeight={speedTapeHeight}
                currentSpeed={currentSpeed}
                vAlphaProt={vAlphaProt}
                vAlphaMax={vAlphaMax}
                normalLawActive={normalLawActive}
            />

            {/* Alpha max bar (normal law only) */}
            <VAlphaMaxBar
                speedTapeX={speedTapeX}
                speedTapeY={speedTapeY}
                speedTapeHeight={speedTapeHeight}
                currentSpeed={currentSpeed}
                vAlphaMax={vAlphaMax}
                normalLawActive={normalLawActive}
            />

            {/* Stall warning (alternate/direct law only) */}
            <VStallWarnBar
                speedTapeX={speedTapeX}
                speedTapeY={speedTapeY}
                speedTapeHeight={speedTapeHeight}
                currentSpeed={currentSpeed}
                vStallWarn={vStallWarn}
                normalLawActive={normalLawActive}
            />

            {/* VLs bar */}
            <VLsBar
                speedTapeX={speedTapeX}
                speedTapeY={speedTapeY}
                speedTapeHeight={speedTapeHeight}
                currentSpeed={currentSpeed}
                vLs={vLs}
                vAlphaProt={vAlphaProt}
                vStallWarn={vStallWarn}
                normalLawActive={normalLawActive}
            />

            {/* Clean config bugs */}
            {showCleanConfigBugs && (
                <>
                    <GreenDotBug
                        speedTapeX={speedTapeX}
                        speedTapeY={speedTapeY}
                        speedTapeHeight={speedTapeHeight}
                        currentSpeed={currentSpeed}
                        greenDot={greenDot}
                        minSpeed={minSpeed}
                        maxSpeed={maxSpeed}
                    />

                    <FlapSpeedBugs
                        speedTapeX={speedTapeX}
                        speedTapeY={speedTapeY}
                        speedTapeHeight={speedTapeHeight}
                        currentSpeed={currentSpeed}
                        slatRetract={slatRetract}
                        flapRetract={flapRetract}
                        minSpeed={minSpeed}
                        maxSpeed={maxSpeed}
                    />
                </>
            )}

            {/* VFe next marker */}
            <VFeNextMarker
                speedTapeX={speedTapeX}
                speedTapeY={speedTapeY}
                speedTapeHeight={speedTapeHeight}
                currentSpeed={currentSpeed}
                vFeNext={vFeNext}
                minSpeed={minSpeed}
                maxSpeed={maxSpeed}
            />
        </g>
    );
};

export default SpeedProtectionBars;
