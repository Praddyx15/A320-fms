import React from 'react';
import { useFMSStore } from '@/state/store';

interface AltitudeTrendTapeProps {
    currentAltitude: number;
    altitudeTapeX: number;
    altitudeTapeY: number;
    altitudeTapeHeight: number;
    minAltitude: number;
    maxAltitude: number;
}

export const AltitudeTrendTape: React.FC<AltitudeTrendTapeProps> = ({
    currentAltitude,
    altitudeTapeX,
    altitudeTapeY,
    altitudeTapeHeight,
    minAltitude,
    maxAltitude
}) => {
    const { controlsState } = useFMSStore();

    // Calculate 6-second altitude trend based on vertical speed
    const calculateAltitudeTrend = (): number => {
        const { vsi } = controlsState;

        // VSI is in feet per minute, convert to feet per second
        const feetPerSecond = vsi / 60;

        // 6-second trend
        const trendAltitude = currentAltitude + (feetPerSecond * 6);

        return trendAltitude;
    };

    const trendAltitude = calculateAltitudeTrend();
    const altitudeDelta = trendAltitude - currentAltitude;

    // Don't show if trend is minimal
    if (Math.abs(altitudeDelta) < 50) {
        return null;
    }

    // Calculate position on altitude tape
    const calculatePosition = (altitude: number): number | null => {
        if (altitude < minAltitude || altitude > maxAltitude) return null;

        const altitudeRange = maxAltitude - minAltitude;
        const relativePosition = (altitude - minAltitude) / altitudeRange;
        return altitudeTapeY + altitudeTapeHeight - (relativePosition * altitudeTapeHeight);
    };

    const currentPos = calculatePosition(currentAltitude);
    const trendPos = calculatePosition(trendAltitude);

    if (currentPos === null || trendPos === null) {
        return null;
    }

    const arrowColor = altitudeDelta > 0 ? '#00ff00' : '#ffaa00';

    return (
        <g className="altitude-trend-tape">
            {/* Trend line */}
            <line
                x1={altitudeTapeX + 45}
                y1={currentPos}
                x2={altitudeTapeX + 45}
                y2={trendPos}
                stroke={arrowColor}
                strokeWidth="3"
                opacity="0.8"
            />

            {/* Arrow head */}
            <path
                d={altitudeDelta > 0
                    ? `M ${altitudeTapeX + 45} ${trendPos} L ${altitudeTapeX + 40} ${trendPos + 8} L ${altitudeTapeX + 50} ${trendPos + 8} Z`
                    : `M ${altitudeTapeX + 45} ${trendPos} L ${altitudeTapeX + 40} ${trendPos - 8} L ${altitudeTapeX + 50} ${trendPos - 8} Z`
                }
                fill={arrowColor}
                opacity="0.8"
            />

            {/* Trend value (optional) */}
            {Math.abs(altitudeDelta) > 200 && (
                <text
                    x={altitudeTapeX + 55}
                    y={trendPos + 4}
                    fill={arrowColor}
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                >
                    {altitudeDelta > 0 ? '+' : ''}{Math.round(altitudeDelta)}
                </text>
            )}
        </g>
    );
};
