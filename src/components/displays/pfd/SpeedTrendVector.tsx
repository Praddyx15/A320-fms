/**
 * SpeedTrendVector - Aviation-accurate 10-second speed trend arrow
 * 
 * Based on FlyByWire aircraft-master SpeedTrendArrow (lines 523-593)
 * Features:
 * - Hysteresis: shows when trend > 2kt/s, hides when < 1kt/s
 * - Uses speedTrend from store (calculated externally)
 * - Yellow color matching A320 PFD specification
 * 
 * @module components/displays/pfd
 */

import React, { useState, useEffect, useRef } from 'react';
import { useFMSStore } from '@/state/store';

interface SpeedTrendVectorProps {
    currentSpeed: number;
    speedTapeX: number;
    speedTapeY: number;
    speedTapeHeight: number;
    minSpeed: number;
    maxSpeed: number;
}

// Constants from FlyByWire SpeedIndicator.tsx
const ValueSpacing = 10;
const DistanceSpacing = 10;

export const SpeedTrendVector: React.FC<SpeedTrendVectorProps> = ({
    currentSpeed,
    speedTapeX,
    speedTapeY,
    speedTapeHeight,
    minSpeed,
    maxSpeed
}) => {
    const { controlsState } = useFMSStore();

    // Hysteresis state - matches FlyByWire implementation
    const [vCTrendHysteresis, setVCTrendHysteresis] = useState(false);
    const prevTrendRef = useRef(0);

    // Get speed trend from store (10-second prediction in kt/s)
    const speedTrend = controlsState.speedTrend;

    // Calculate speed trend if not provided by store
    // Uses thrust and altitude as fallback
    const calculateSpeedTrend = (): number => {
        if (speedTrend !== 0) {
            return speedTrend;
        }

        // Fallback calculation based on thrust
        const { engine1Thrust, engine2Thrust, altitude } = controlsState;
        const avgThrust = (engine1Thrust + engine2Thrust) / 2;

        // Simplified acceleration calculation
        const baseAcceleration = (avgThrust - 45) * 0.08;
        const altitudeFactor = Math.max(0.5, 1 - (altitude / 45000));
        const acceleration = baseAcceleration * altitudeFactor;

        return acceleration; // kt/s
    };

    const currentTrend = calculateSpeedTrend();

    // Apply hysteresis (from FlyByWire SpeedTrendArrow)
    // Hide below 1 kt/s, show above 2 kt/s
    useEffect(() => {
        if (Math.abs(currentTrend) < 1) {
            setVCTrendHysteresis(false);
        } else if (Math.abs(currentTrend) > 2) {
            setVCTrendHysteresis(true);
        }
        prevTrendRef.current = currentTrend;
    }, [currentTrend]);

    // Don't render if hysteresis is off
    if (!vCTrendHysteresis) {
        return null;
    }

    // Calculate 10-second predicted speed
    const trendSpeed = currentSpeed + (currentTrend * 10);
    const speedDelta = trendSpeed - currentSpeed;

    // Calculate position on speed tape
    const calculatePosition = (speed: number): number | null => {
        if (speed < minSpeed - 50 || speed > maxSpeed + 50) return null;

        const speedRange = maxSpeed - minSpeed;
        const relativePosition = (speed - minSpeed) / speedRange;
        return speedTapeY + speedTapeHeight - (relativePosition * speedTapeHeight);
    };

    const currentPos = calculatePosition(currentSpeed);
    const trendPos = calculatePosition(trendSpeed);

    if (currentPos === null || trendPos === null) {
        return null;
    }

    // Calculate offset using FlyByWire formula
    const offset = (-speedDelta * DistanceSpacing) / ValueSpacing;
    const neutralPos = currentPos;
    const sign = Math.sign(speedDelta);

    // Arrow path based on direction
    let arrowPath: string;
    if (sign > 0) {
        // Upward arrow
        arrowPath = `M ${speedTapeX + 40} ${trendPos} l -4 8 M ${speedTapeX + 40} ${trendPos} l 4 8`;
    } else {
        // Downward arrow
        arrowPath = `M ${speedTapeX + 40} ${trendPos} l -4 -8 M ${speedTapeX + 40} ${trendPos} l 4 -8`;
    }

    return (
        <g className="speed-trend-vector">
            {/* Trend line - Yellow per A320 spec */}
            <line
                x1={speedTapeX + 40}
                y1={currentPos}
                x2={speedTapeX + 40}
                y2={trendPos}
                stroke="#ffff00"
                strokeWidth="2"
            />

            {/* Arrow head - V-shape */}
            <path
                d={arrowPath}
                stroke="#ffff00"
                strokeWidth="2"
                fill="none"
            />

            {/* Trend value (show if significant) */}
            {Math.abs(speedDelta) > 10 && (
                <text
                    x={speedTapeX + 50}
                    y={trendPos + 4}
                    fill="#ffff00"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                >
                    {speedDelta > 0 ? '+' : ''}{Math.round(speedDelta)}
                </text>
            )}
        </g>
    );
};
