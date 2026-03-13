import React from 'react';
import { useFMSStore } from '@/state/store';

export const AdditionalIndicators: React.FC = () => {
    const { controlsState } = useFMSStore();

    const {
        mach,
        groundSpeed,
        altitude,
        selectedAltitude,
        lateralMode,
        verticalMode
    } = controlsState;

    // Decision Height (DH) - typically set for approaches
    const decisionHeight = 200; // Example DH
    const showDH = altitude < 2500 && (lateralMode === 'APP' || lateralMode === 'LOC');

    // Radio Altitude (RA) - shown below 2500ft
    const radioAltitude = Math.max(0, altitude); // Simplified - would use actual RA sensor
    const showRA = altitude < 2500;

    return (
        <g className="additional-indicators">
            {/* Mach Number - Top Left */}
            <g transform="translate(20, 40)">
                <rect
                    x="0"
                    y="0"
                    width="70"
                    height="30"
                    fill="#0a0e1a"
                    stroke="#22c55e"
                    strokeWidth="2"
                    rx="4"
                />
                <text
                    x="8"
                    y="12"
                    fill="#00ffff"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                >
                    MACH
                </text>
                <text
                    x="35"
                    y="25"
                    fill="#22c55e"
                    fontSize="16"
                    fontFamily="monospace"
                    fontWeight="bold"
                    textAnchor="middle"
                >
                    {mach.toFixed(3).substring(1)}
                </text>
            </g>

            {/* Ground Speed - Top Right */}
            <g transform="translate(810, 40)">
                <rect
                    x="0"
                    y="0"
                    width="70"
                    height="30"
                    fill="#0a0e1a"
                    stroke="#22c55e"
                    strokeWidth="2"
                    rx="4"
                />
                <text
                    x="8"
                    y="12"
                    fill="#00ffff"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                >
                    GS
                </text>
                <text
                    x="35"
                    y="25"
                    fill="#22c55e"
                    fontSize="16"
                    fontFamily="monospace"
                    fontWeight="bold"
                    textAnchor="middle"
                >
                    {Math.round(groundSpeed)}
                </text>
            </g>

            {/* Decision Height Indicator */}
            {showDH && (
                <g transform="translate(740, 200)">
                    <rect
                        x="0"
                        y="0"
                        width="90"
                        height="25"
                        fill="#0a0e1a"
                        stroke="#ffaa00"
                        strokeWidth="2"
                        rx="4"
                    />
                    <text
                        x="45"
                        y="17"
                        fill="#ffaa00"
                        fontSize="14"
                        fontFamily="monospace"
                        fontWeight="bold"
                        textAnchor="middle"
                    >
                        DH {decisionHeight}
                    </text>
                </g>
            )}

            {/* Radio Altitude */}
            {showRA && (
                <g transform="translate(740, 500)">
                    <rect
                        x="0"
                        y="0"
                        width="90"
                        height="30"
                        fill="#0a0e1a"
                        stroke={radioAltitude < 500 ? '#ffaa00' : '#22c55e'}
                        strokeWidth="2"
                        rx="4"
                    />
                    <text
                        x="8"
                        y="12"
                        fill="#00ffff"
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="bold"
                    >
                        RA
                    </text>
                    <text
                        x="45"
                        y="25"
                        fill={radioAltitude < 500 ? '#ffaa00' : '#22c55e'}
                        fontSize="16"
                        fontFamily="monospace"
                        fontWeight="bold"
                        textAnchor="middle"
                    >
                        {Math.round(radioAltitude)}
                    </text>
                </g>
            )}

            {/* Selected Altitude Bug on Altitude Tape */}
            {Math.abs(selectedAltitude - altitude) > 100 && (
                <g transform="translate(740, 350)">
                    {/* Calculate position based on altitude difference */}
                    {(() => {
                        const altDiff = selectedAltitude - altitude;
                        const pixelsPerFoot = 500 / 1000; // 500px for 1000ft range
                        const yOffset = -altDiff * pixelsPerFoot;

                        // Only show if within visible range
                        if (Math.abs(yOffset) < 250) {
                            return (
                                <g transform={`translate(0, ${yOffset})`}>
                                    <path
                                        d="M 95 0 L 105 -8 L 105 8 Z"
                                        fill="#00ffff"
                                        stroke="#000"
                                        strokeWidth="1"
                                    />
                                    <text
                                        x="110"
                                        y="5"
                                        fill="#00ffff"
                                        fontSize="12"
                                        fontFamily="monospace"
                                        fontWeight="bold"
                                    >
                                        {Math.round(selectedAltitude / 100)}
                                    </text>
                                </g>
                            );
                        }
                        return null;
                    })()}
                </g>
            )}

            {/* Landing Gear Indicator (when below 15,000ft) */}
            {altitude < 15000 && (
                <g transform="translate(400, 650)">
                    <circle
                        cx="0"
                        cy="0"
                        r="15"
                        fill="#22c55e"
                        stroke="#0a0e1a"
                        strokeWidth="2"
                    />
                    <text
                        x="0"
                        y="5"
                        fill="#0a0e1a"
                        fontSize="14"
                        fontFamily="monospace"
                        fontWeight="bold"
                        textAnchor="middle"
                    >
                        G
                    </text>
                </g>
            )}

            {/* Flap Position Indicator */}
            {altitude < 20000 && (
                <g transform="translate(500, 650)">
                    <rect
                        x="-25"
                        y="-15"
                        width="50"
                        height="30"
                        fill="#0a0e1a"
                        stroke="#22c55e"
                        strokeWidth="2"
                        rx="4"
                    />
                    <text
                        x="0"
                        y="5"
                        fill="#22c55e"
                        fontSize="14"
                        fontFamily="monospace"
                        fontWeight="bold"
                        textAnchor="middle"
                    >
                        F 0
                    </text>
                </g>
            )}
        </g>
    );
};
